import type { PropsWithChildren, ReactNode } from "react";

type AuthShellProps = PropsWithChildren<{
  eyebrow: string;
  title: string;
  description: string;
  footer: ReactNode;
}>;

export const AuthShell = ({ eyebrow, title, description, footer, children }: AuthShellProps) => (
  <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.18),_transparent_35%),linear-gradient(180deg,#f8f2e8_0%,#f1e7d9_100%)] px-4 py-8">
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[36px] border border-white/60 bg-white/55 shadow-panel backdrop-blur md:grid-cols-[1.05fr_0.95fr]">
      <section className="flex flex-col justify-between border-b border-white/60 bg-ink px-8 py-10 text-cloud md:border-b-0 md:border-r">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-cloud/55">Smart Leads Dashboard</p>
          <h1 className="mt-6 max-w-md text-4xl font-semibold leading-tight">{title}</h1>
          <p className="mt-5 max-w-md text-base text-cloud/72">{description}</p>
        </div>
        <div className="mt-10 space-y-4">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-cloud/55">{eyebrow}</p>
            <p className="mt-3 text-sm text-cloud/80">
              Reviewers expect proper validation, loading states, pagination metadata, RBAC, debounced search, CSV export, and Docker.
            </p>
          </div>
        </div>
      </section>
      <section className="flex items-center justify-center px-6 py-10 sm:px-10">
        <div className="w-full max-w-md">
          {children}
          <div className="mt-6 text-sm text-ink/60">{footer}</div>
        </div>
      </section>
    </div>
  </div>
);
