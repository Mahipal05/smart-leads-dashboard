type EmptyStateProps = {
  title: string;
  description: string;
};

export const EmptyState = ({ title, description }: EmptyStateProps) => (
  <div className="rounded-[28px] border border-dashed border-border bg-cloud/70 px-6 py-14 text-center">
    <p className="text-lg font-semibold text-ink">{title}</p>
    <p className="mt-2 text-sm text-ink/60">{description}</p>
  </div>
);
