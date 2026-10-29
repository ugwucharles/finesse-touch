import React from "react";
import { cn } from "@/lib/utils";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export function Label({
  children,
  className,
  required = false,
  ...props
}: LabelProps) {
  return (
    <label
      className={cn("block text-xs font-semibold uppercase tracking-wider text-stone-800", className)}
      {...props}
    >
      {children}
      {required && <span className="ml-1 text-status-error-text" aria-hidden="true">*</span>}
    </label>
  );
}
