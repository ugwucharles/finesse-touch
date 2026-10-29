import React from "react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
  description?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id, disabled, ...props }, ref) => {
    const inputId = id || (typeof label === "string" ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="flex items-start gap-3">
        <div className="flex h-5 items-center">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            disabled={disabled}
            className={cn(
              "h-4 w-4 rounded border-border text-brand-orange transition-colors focus:ring-2 focus:ring-brand-orange focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50",
              className
            )}
            {...props}
          />
        </div>
        <div className="text-sm">
          <label htmlFor={inputId} className={cn("font-medium text-stone-900 cursor-pointer", disabled && "cursor-not-allowed opacity-50")}>
            {label}
          </label>
          {description && <p className="text-xs text-stone-500 mt-0.5">{description}</p>}
        </div>
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
