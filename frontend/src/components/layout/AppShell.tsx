import type { PropsWithChildren } from "react";
import { LogOut } from "lucide-react";

import { Button } from "../ui/Button";
import type { User } from "../../types";

type AppShellProps = PropsWithChildren<{
  user: User;
  onLogout: () => void;
}>;

export const AppShell = ({ user, onLogout, children }: AppShellProps) => (
  <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(217,119,6,0.18),_transparent_30%),radial-gradient(circle_at_top_left,_rgba(15,118,110,0.16),_transparent_30%),linear-gradient(180deg,#f8f1e6_0%,#f4ebdf_100%)]">
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="rounded-[32px] border border-white/70 bg-white/70 p-6 shadow-panel backdrop-blur">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-ink/50">Lead operations command center</p>
            <h1 className="mt-3 text-3xl font-semibold text-ink">Smart Leads Dashboard</h1>
            <p className="mt-2 max-w-2xl text-sm text-ink/62">
              JWT auth, protected routes, role-aware actions, debounced search, backend pagination, CSV export, and reviewer-friendly UX states.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="rounded-full border border-border bg-cloud px-4 py-2 text-sm text-ink">
              {user.name} • <span className="capitalize text-brand">{user.role}</span>
            </div>
            <Button variant="secondary" onClick={onLogout}>
              <span className="inline-flex items-center gap-2">
                <LogOut className="h-4 w-4" />
                Logout
              </span>
            </Button>
          </div>
        </div>
      </header>
      <main className="mt-6">{children}</main>
    </div>
  </div>
);
