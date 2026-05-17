import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

import { cn } from "../../lib/utils";

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "ghost" | "danger";
    size?: "sm" | "md";
    loading?: boolean;
  }
>;

export const Button = ({
  children,
  className,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  ...props
}: ButtonProps) => (
  <button
    className={cn(
      "inline-flex items-center justify-center rounded-full font-medium transition focus:outline-none focus:ring-2 focus:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-60",
      variant === "primary" && "bg-ink text-cloud shadow-panel hover:bg-brand",
      variant === "secondary" && "border border-border bg-cloud text-ink hover:border-brand hover:text-brand",
      variant === "ghost" && "bg-transparent text-ink hover:bg-ink/5",
      variant === "danger" && "bg-rose-600 text-white hover:bg-rose-700",
      size === "sm" ? "px-4 py-2 text-sm" : "px-5 py-3 text-sm",
      className
    )}
    disabled={disabled || loading}
    {...props}
  >
    {loading ? "Working..." : children}
  </button>
);
