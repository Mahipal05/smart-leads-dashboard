import type { PropsWithChildren, ReactNode } from "react";
import { X } from "lucide-react";

import { cn } from "../../lib/utils";

type ModalProps = PropsWithChildren<{
  isOpen: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  footer?: ReactNode;
  className?: string;
}>;

export const Modal = ({ isOpen, title, description, onClose, footer, className, children }: ModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm">
      <div className={cn("w-full max-w-2xl rounded-[32px] bg-cloud p-6 shadow-panel", className)}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-ink">{title}</h2>
            {description ? <p className="mt-2 text-sm text-ink/60">{description}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-border p-2 text-ink/60 transition hover:border-brand hover:text-brand"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-6">{children}</div>
        {footer ? <div className="mt-6 flex flex-wrap justify-end gap-3">{footer}</div> : null}
      </div>
    </div>
  );
};
