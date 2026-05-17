import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "../../lib/utils";

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
};

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, hint, className, ...props }, ref) => (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-ink/80">{label}</span>
      <input
        ref={ref}
        className={cn(
          "w-full rounded-2xl border border-border bg-white/90 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-2 focus:ring-brand/15",
          error && "border-rose-400 focus:border-rose-500 focus:ring-rose-200",
          className
        )}
        {...props}
      />
      {error ? <p className="text-sm text-rose-600">{error}</p> : hint ? <p className="text-sm text-ink/55">{hint}</p> : null}
    </label>
  )
);

InputField.displayName = "InputField";
