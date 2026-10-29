import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "orange" | "peach" | "brown" | "success" | "warning" | "error" | "outline";
  size?: "sm" | "md";
}

export function Badge({
  variant = "orange",
  size = "md",
  className,
  children,
  ...props
}: BadgeProps) {
  const baseStyles = "inline-flex items-center font-semibold uppercase tracking-wider rounded-full";

  const variantStyles = {
    orange: "bg-brand-orange/15 text-brand-orange border border-brand-orange/30",
    peach: "bg-brand-peach/30 text-brand-brown border border-brand-peach/60",
    brown: "bg-brand-brown text-white border border-brand-brown",
    success: "bg-status-success-bg text-status-success-text border border-status-success-border",
    warning: "bg-status-warning-bg text-status-warning-text border border-status-warning-border",
    error: "bg-status-error-bg text-status-error-text border border-status-error-border",
    outline: "border border-border text-stone-700 bg-transparent",
  };

  const sizeStyles = {
    sm: "text-[10px] px-2 py-0.5",
    md: "text-xs px-2.5 py-1",
  };

  return (
    <span className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)} {...props}>
      {children}
    </span>
  );
}
