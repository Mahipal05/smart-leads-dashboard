import type { LeadStatus } from "../../types";
import { cn } from "../../lib/utils";

type StatusBadgeProps = {
  status: LeadStatus;
};

export const StatusBadge = ({ status }: StatusBadgeProps) => (
  <span
    className={cn(
      "inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]",
      status === "new" && "bg-sky-100 text-sky-700",
      status === "contacted" && "bg-amber-100 text-amber-700",
      status === "qualified" && "bg-emerald-100 text-emerald-700",
      status === "lost" && "bg-rose-100 text-rose-700"
    )}
  >
    {status}
  </span>
);
