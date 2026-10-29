import React from "react";
import { cn, formatCurrency } from "@/lib/utils";

export interface PriceLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  amountInCents: number;
  size?: "sm" | "md" | "lg";
  unit?: string; // e.g. "per serving" or "per tray"
}

export function PriceLabel({
  amountInCents,
  size = "md",
  unit,
  className,
  ...props
}: PriceLabelProps) {
  const formatted = formatCurrency(amountInCents);

  const sizeClasses = {
    sm: "text-sm",
    md: "text-base sm:text-lg",
    lg: "text-xl sm:text-2xl font-bold",
  };

  return (
    <span className={cn("inline-flex items-baseline gap-1 font-serif text-brand-brown", className)} {...props}>
      <span className={cn("tabular-nums font-bold", sizeClasses[size])}>{formatted}</span>
      {unit && <span className="text-xs font-sans text-stone-500 font-normal">/{unit}</span>}
    </span>
  );
}
