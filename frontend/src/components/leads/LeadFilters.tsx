import { Download, Plus, RotateCcw, Search } from "lucide-react";

import { Button } from "../ui/Button";
import { InputField } from "../ui/InputField";
import { SelectField } from "../ui/SelectField";
import type { LeadFilters } from "../../types";

type LeadFiltersProps = {
  filters: LeadFilters;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: LeadFilters["status"]) => void;
  onSourceChange: (value: LeadFilters["source"]) => void;
  onSortChange: (value: string) => void;
  onReset: () => void;
  onCreate: () => void;
  onExport: () => void;
  exporting: boolean;
};

export const LeadFiltersPanel = ({
  filters,
  onSearchChange,
  onStatusChange,
  onSourceChange,
  onSortChange,
  onReset,
  onCreate,
  onExport,
  exporting
}: LeadFiltersProps) => (
  <section className="rounded-[32px] border border-white/70 bg-white/75 p-6 shadow-panel backdrop-blur">
    <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
      <div className="grid flex-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="relative">
          <InputField
            label="Search"
            placeholder="Find by name or email"
            value={filters.search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="pl-11"
          />
          <Search className="pointer-events-none absolute left-4 top-[51px] h-4 w-4 text-ink/35" />
        </div>
        <SelectField
          label="Status"
          value={filters.status}
          onChange={(event) => onStatusChange(event.target.value as LeadFilters["status"])}
          options={[
            { label: "All statuses", value: "all" },
            { label: "New", value: "new" },
            { label: "Contacted", value: "contacted" },
            { label: "Qualified", value: "qualified" },
            { label: "Lost", value: "lost" }
          ]}
        />
        <SelectField
          label="Source"
          value={filters.source}
          onChange={(event) => onSourceChange(event.target.value as LeadFilters["source"])}
          options={[
            { label: "All sources", value: "all" },
            { label: "Website", value: "website" },
            { label: "Instagram", value: "instagram" },
            { label: "Referral", value: "referral" }
          ]}
        />
        <SelectField
          label="Sort"
          value={`${filters.sortBy}:${filters.sortOrder}`}
          onChange={(event) => onSortChange(event.target.value)}
          options={[
            { label: "Latest first", value: "createdAt:desc" },
            { label: "Oldest first", value: "createdAt:asc" },
            { label: "Name A-Z", value: "name:asc" },
            { label: "Name Z-A", value: "name:desc" }
          ]}
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={onReset}>
          <span className="inline-flex items-center gap-2">
            <RotateCcw className="h-4 w-4" />
            Reset
          </span>
        </Button>
        <Button variant="secondary" loading={exporting} onClick={onExport}>
          <span className="inline-flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </span>
        </Button>
        <Button onClick={onCreate}>
          <span className="inline-flex items-center gap-2">
            <Plus className="h-4 w-4" />
            New Lead
          </span>
        </Button>
      </div>
    </div>
  </section>
);
