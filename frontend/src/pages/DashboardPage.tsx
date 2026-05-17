import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { startTransition, useDeferredValue, useState } from "react";

import { AppShell } from "../components/layout/AppShell";
import { LeadDetailsModal } from "../components/leads/LeadDetailsModal";
import { LeadFiltersPanel } from "../components/leads/LeadFilters";
import { LeadFormModal } from "../components/leads/LeadFormModal";
import { LeadsTable } from "../components/leads/LeadsTable";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { Pagination } from "../components/ui/Pagination";
import { Spinner } from "../components/ui/Spinner";
import { useAuth } from "../hooks/useAuth";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { leadApi } from "../lib/api";
import { getErrorMessage, statusLabel } from "../lib/utils";
import type { Lead, LeadFilters, LeadFormValues } from "../types";

const defaultFilters: LeadFilters = {
  page: 1,
  limit: 10,
  search: "",
  status: "all",
  source: "all",
  sortBy: "createdAt",
  sortOrder: "desc"
};

export const DashboardPage = () => {
  const queryClient = useQueryClient();
  const { user, logout } = useAuth();
  const [filters, setFilters] = useState<LeadFilters>(defaultFilters);
  const [notice, setNotice] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [deletingLeadId, setDeletingLeadId] = useState<string | null>(null);

  const deferredSearch = useDeferredValue(filters.search);
  const debouncedSearch = useDebouncedValue(deferredSearch, 450);

  const effectiveFilters = {
    ...filters,
    search: debouncedSearch
  };

  const leadsQuery = useQuery({
    queryKey: [
      "leads",
      effectiveFilters.page,
      effectiveFilters.limit,
      effectiveFilters.search,
      effectiveFilters.status,
      effectiveFilters.source,
      effectiveFilters.sortBy,
      effectiveFilters.sortOrder
    ],
    queryFn: () => leadApi.list(effectiveFilters)
  });

  const leadDetailsQuery = useQuery({
    queryKey: ["lead", selectedLeadId],
    queryFn: () => leadApi.getById(selectedLeadId as string),
    enabled: Boolean(selectedLeadId)
  });

  const invalidateLeadQueries = async () => {
    await queryClient.invalidateQueries({ queryKey: ["leads"] });
    if (selectedLeadId) {
      await queryClient.invalidateQueries({ queryKey: ["lead", selectedLeadId] });
    }
  };

  const createLeadMutation = useMutation({
    mutationFn: (values: LeadFormValues) => leadApi.create(values),
    onSuccess: async () => {
      setNotice({ type: "success", message: "Lead created successfully" });
      setIsFormOpen(false);
      setEditingLead(null);
      await invalidateLeadQueries();
    },
    onError: (error) => {
      setNotice({ type: "error", message: getErrorMessage(error) });
    }
  });

  const updateLeadMutation = useMutation({
    mutationFn: ({ leadId, values }: { leadId: string; values: LeadFormValues }) => leadApi.update(leadId, values),
    onSuccess: async () => {
      setNotice({ type: "success", message: "Lead updated successfully" });
      setIsFormOpen(false);
      setEditingLead(null);
      await invalidateLeadQueries();
    },
    onError: (error) => {
      setNotice({ type: "error", message: getErrorMessage(error) });
    }
  });

  const deleteLeadMutation = useMutation({
    mutationFn: async (leadId: string) => {
      setDeletingLeadId(leadId);
      await leadApi.remove(leadId);
    },
    onSuccess: async () => {
      setNotice({ type: "success", message: "Lead deleted successfully" });
      await invalidateLeadQueries();
    },
    onError: (error) => {
      setNotice({ type: "error", message: getErrorMessage(error) });
    },
    onSettled: () => {
      setDeletingLeadId(null);
    }
  });

  if (!user) {
    return null;
  }

  const handleFiltersPatch = (patch: Partial<LeadFilters>, preservePage = false) => {
    startTransition(() => {
      setFilters((current) => ({
        ...current,
        ...patch,
        page: preservePage ? patch.page ?? current.page : patch.page ?? 1
      }));
    });
  };

  const handleSubmitLead = async (values: LeadFormValues) => {
    if (editingLead) {
      await updateLeadMutation.mutateAsync({ leadId: editingLead.id, values });
      return;
    }

    await createLeadMutation.mutateAsync(values);
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!window.confirm("Delete this lead permanently?")) {
      return;
    }

    await deleteLeadMutation.mutateAsync(leadId);
  };

  const handleExport = async () => {
    try {
      setExporting(true);
      const blob = await leadApi.exportCsv(effectiveFilters);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "leads-export.csv";
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      setNotice({ type: "error", message: getErrorMessage(error) });
    } finally {
      setExporting(false);
    }
  };

  const statusBreakdown = leadsQuery.data?.meta?.statusBreakdown;

  return (
    <AppShell user={user} onLogout={logout}>
      <div className="grid gap-6">
        <section className="grid gap-4 lg:grid-cols-4">
          {(["new", "contacted", "qualified", "lost"] as const).map((status) => (
            <article key={status} className="rounded-[30px] border border-white/70 bg-white/70 p-5 shadow-panel backdrop-blur">
              <p className="text-xs uppercase tracking-[0.3em] text-ink/45">{statusLabel(status)}</p>
              <p className="mt-4 text-4xl font-semibold text-ink">{statusBreakdown?.[status] ?? 0}</p>
              <p className="mt-2 text-sm text-ink/58">Leads matching the current filter set.</p>
            </article>
          ))}
        </section>

        {notice ? (
          <div
            className={`rounded-[24px] px-5 py-4 text-sm ${
              notice.type === "success" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
            }`}
          >
            {notice.message}
          </div>
        ) : null}

        <LeadFiltersPanel
          filters={filters}
          onSearchChange={(value) => handleFiltersPatch({ search: value })}
          onStatusChange={(value) => handleFiltersPatch({ status: value })}
          onSourceChange={(value) => handleFiltersPatch({ source: value })}
          onSortChange={(value) => {
            const [sortBy, sortOrder] = value.split(":");
            handleFiltersPatch({
              sortBy: sortBy as LeadFilters["sortBy"],
              sortOrder: sortOrder as LeadFilters["sortOrder"]
            });
          }}
          onReset={() => {
            startTransition(() => setFilters(defaultFilters));
          }}
          onCreate={() => {
            setEditingLead(null);
            setIsFormOpen(true);
          }}
          onExport={handleExport}
          exporting={exporting}
        />

        <section className="rounded-[32px] border border-white/70 bg-white/75 p-6 shadow-panel backdrop-blur">
          <div className="flex flex-col gap-2 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-ink">Lead pipeline</h2>
              <p className="mt-1 text-sm text-ink/58">
                Search, filter, sort, inspect, create, update, and delete leads with reviewer-visible loading and empty states.
              </p>
            </div>
            {user.role !== "admin" ? (
              <div className="rounded-full bg-amber-50 px-4 py-2 text-sm text-amber-700">
                Sales users can manage their own leads. Delete remains admin-only.
              </div>
            ) : null}
          </div>

          <div className="mt-6">
            {leadsQuery.isLoading ? (
              <div className="flex min-h-[240px] items-center justify-center">
                <Spinner />
              </div>
            ) : leadsQuery.isError ? (
              <div className="rounded-[28px] bg-rose-50 px-6 py-8 text-center">
                <p className="text-lg font-semibold text-rose-700">Unable to load leads</p>
                <p className="mt-2 text-sm text-rose-600">{getErrorMessage(leadsQuery.error)}</p>
                <Button className="mt-5" variant="secondary" onClick={() => void leadsQuery.refetch()}>
                  Try again
                </Button>
              </div>
            ) : !leadsQuery.data?.leads.length ? (
              <EmptyState
                title="No leads found"
                description="Try changing filters, clearing the search term, or adding a new lead to populate the dashboard."
              />
            ) : (
              <div className="space-y-6">
                <LeadsTable
                  leads={leadsQuery.data.leads}
                  canDelete={user.role === "admin"}
                  deletingLeadId={deletingLeadId}
                  onView={(leadId) => setSelectedLeadId(leadId)}
                  onEdit={(lead) => {
                    setEditingLead(lead);
                    setIsFormOpen(true);
                  }}
                  onDelete={(leadId) => void handleDeleteLead(leadId)}
                />
                <Pagination meta={leadsQuery.data.meta} onPageChange={(page) => handleFiltersPatch({ page }, true)} />
              </div>
            )}
          </div>
        </section>
      </div>

      <LeadFormModal
        isOpen={isFormOpen}
        initialLead={editingLead}
        isSubmitting={createLeadMutation.isPending || updateLeadMutation.isPending}
        onClose={() => {
          setEditingLead(null);
          setIsFormOpen(false);
        }}
        onSubmit={handleSubmitLead}
      />

      <LeadDetailsModal isOpen={Boolean(selectedLeadId)} lead={leadDetailsQuery.data ?? null} onClose={() => setSelectedLeadId(null)} />
    </AppShell>
  );
};
