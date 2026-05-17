import { Button } from "./Button";
import type { PaginationMeta } from "../../types";

type PaginationProps = {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
};

export const Pagination = ({ meta, onPageChange }: PaginationProps) => (
  <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
    <p className="text-sm text-ink/60">
      Page {meta.page} of {meta.totalPages} • {meta.total} total leads
    </p>
    <div className="flex items-center gap-3">
      <Button
        variant="secondary"
        size="sm"
        disabled={!meta.hasPreviousPage}
        onClick={() => onPageChange(meta.page - 1)}
      >
        Previous
      </Button>
      <Button variant="secondary" size="sm" disabled={!meta.hasNextPage} onClick={() => onPageChange(meta.page + 1)}>
        Next
      </Button>
    </div>
  </div>
);
