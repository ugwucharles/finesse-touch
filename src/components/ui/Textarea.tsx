import React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, disabled, id, rows = 4, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        disabled={disabled}
        aria-invalid={error ? "true" : undefined}
        className={cn(
          "w-full rounded border bg-surface px-3.5 py-2.5 text-sm text-stone-900 transition-colors placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-1 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-stone-400",
          error
            ? "border-status-error-border focus:border-status-error-text focus:ring-status-error-text"
            : "border-border hover:border-brand-orange/60 focus:border-brand-orange",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";
