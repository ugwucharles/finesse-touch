import React from "react";
import { cn } from "@/lib/utils";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "info" | "success" | "warning" | "error";
  title?: string;
  icon?: React.ReactNode;
}

export function Alert({
  variant = "info",
  title,
  icon,
  className,
  children,
  ...props
}: AlertProps) {
  const isError = variant === "error";

  const variantStyles = {
    info: "bg-surface-muted border-border text-stone-800",
    success: "bg-status-success-bg border-status-success-border text-status-success-text",
    warning: "bg-status-warning-bg border-status-warning-border text-status-warning-text",
    error: "bg-status-error-bg border-status-error-border text-status-error-text",
  };

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className={cn("rounded border p-4 text-sm flex items-start gap-3", variantStyles[variant], className)}
      {...props}
    >
      {icon && <div className="shrink-0 mt-0.5">{icon}</div>}
      <div className="flex-1">
        {title && <h5 className="font-semibold mb-1 tracking-tight">{title}</h5>}
        <div className="text-sm opacity-90">{children}</div>
      </div>
    </div>
  );
}
