import { forwardRef, type SelectHTMLAttributes } from "react";

import { cn } from "../../lib/utils";

type Option = {
  label: string;
  value: string;
};

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  options: Option[];
};

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, error, options, className, ...props }, ref) => (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-ink/80">{label}</span>
      <select
        ref={ref}
        className={cn(
          "w-full rounded-2xl border border-border bg-white/90 px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15",
          error && "border-rose-400 focus:border-rose-500 focus:ring-rose-200",
          className
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
    </label>
  )
);

SelectField.displayName = "SelectField";
