import React from "react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  placeholder?: string;
  error?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, placeholder, error, disabled, id, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <select
          ref={ref}
          id={id}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          className={cn(
            "w-full appearance-none rounded border bg-surface px-3.5 py-2 pr-10 text-sm text-stone-900 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-1 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-stone-400",
            error
              ? "border-status-error-border focus:border-status-error-text focus:ring-status-error-text"
              : "border-border hover:border-brand-orange/60 focus:border-brand-orange",
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-stone-500">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    );
  }
);

Select.displayName = "Select";
