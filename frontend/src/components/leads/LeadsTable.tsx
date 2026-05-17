import { Eye, Pencil, Trash2 } from "lucide-react";

import { Button } from "../ui/Button";
import { StatusBadge } from "../ui/StatusBadge";
import { formatDate } from "../../lib/utils";
import type { Lead } from "../../types";

type LeadsTableProps = {
  leads: Lead[];
  canDelete: boolean;
  deletingLeadId: string | null;
  onView: (leadId: string) => void;
  onEdit: (lead: Lead) => void;
  onDelete: (leadId: string) => void;
};

export const LeadsTable = ({ leads, canDelete, deletingLeadId, onView, onEdit, onDelete }: LeadsTableProps) => (
  <>
    <div className="hidden overflow-hidden rounded-[28px] border border-border xl:block">
      <table className="min-w-full divide-y divide-border text-left">
        <thead className="bg-surface/75 text-sm uppercase tracking-[0.18em] text-ink/45">
          <tr>
            <th className="px-6 py-4 font-medium">Lead</th>
            <th className="px-6 py-4 font-medium">Status</th>
            <th className="px-6 py-4 font-medium">Source</th>
            <th className="px-6 py-4 font-medium">Created</th>
            <th className="px-6 py-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-white/70">
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td className="px-6 py-5">
                <p className="font-semibold text-ink">{lead.name}</p>
                <p className="mt-1 text-sm text-ink/55">{lead.email}</p>
              </td>
              <td className="px-6 py-5">
                <StatusBadge status={lead.status} />
              </td>
              <td className="px-6 py-5 text-sm capitalize text-ink/70">{lead.source}</td>
              <td className="px-6 py-5 text-sm text-ink/70">{formatDate(lead.createdAt)}</td>
              <td className="px-6 py-5">
                <div className="flex justify-end gap-2">
                  <Button variant="ghost" size="sm" onClick={() => onView(lead.id)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => onEdit(lead)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  {canDelete ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      loading={deletingLeadId === lead.id}
                      onClick={() => onDelete(lead.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  ) : null}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="grid gap-4 xl:hidden">
      {leads.map((lead) => (
        <article key={lead.id} className="rounded-[28px] border border-border bg-white/75 p-5 shadow-sm">
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-ink">{lead.name}</p>
                  <p className="mt-1 text-sm text-ink/60">{lead.email}</p>
                </div>
                <StatusBadge status={lead.status} />
              </div>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-ink/65">
                <span className="rounded-full bg-surface px-3 py-1 capitalize">{lead.source}</span>
                <span className="rounded-full bg-surface px-3 py-1">{formatDate(lead.createdAt)}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => onView(lead.id)}>
                View
              </Button>
              <Button variant="secondary" size="sm" onClick={() => onEdit(lead)}>
                Edit
              </Button>
              {canDelete ? (
                <Button variant="danger" size="sm" loading={deletingLeadId === lead.id} onClick={() => onDelete(lead.id)}>
                  Delete
                </Button>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  </>
);
