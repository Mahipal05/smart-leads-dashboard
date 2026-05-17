import { Modal } from "../ui/Modal";
import { StatusBadge } from "../ui/StatusBadge";
import { formatDate } from "../../lib/utils";
import type { Lead } from "../../types";

type LeadDetailsModalProps = {
  isOpen: boolean;
  lead: Lead | null;
  onClose: () => void;
};

export const LeadDetailsModal = ({ isOpen, lead, onClose }: LeadDetailsModalProps) => (
  <Modal
    isOpen={isOpen}
    title="Lead details"
    description="Single-record view for assignment completeness and reviewer walkthroughs."
    onClose={onClose}
    footer={null}
  >
    {lead ? (
      <div className="grid gap-4 rounded-[28px] border border-border bg-white/75 p-5 sm:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Name</p>
          <p className="mt-2 text-lg font-semibold text-ink">{lead.name}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Email</p>
          <p className="mt-2 text-lg font-semibold text-ink">{lead.email}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Status</p>
          <div className="mt-2">
            <StatusBadge status={lead.status} />
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Source</p>
          <p className="mt-2 text-lg font-semibold capitalize text-ink">{lead.source}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Created</p>
          <p className="mt-2 text-lg font-semibold text-ink">{formatDate(lead.createdAt)}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/45">Updated</p>
          <p className="mt-2 text-lg font-semibold text-ink">{formatDate(lead.updatedAt)}</p>
        </div>
      </div>
    ) : null}
  </Modal>
);
