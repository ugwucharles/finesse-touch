import React from "react";
import { cn } from "@/lib/utils";

export interface QuantityControlProps {
  value: number;
  min?: number;
  max?: number;
  onIncrement: () => void;
  onDecrement: () => void;
  disabled?: boolean;
  className?: string;
  size?: "sm" | "md";
}

export function QuantityControl({
  value,
  min = 1,
  max = 99,
  onIncrement,
  onDecrement,
  disabled = false,
  className,
  size = "md",
}: QuantityControlProps) {
  const isMin = value <= min;
  const isMax = value >= max;

  const sizeClasses = {
    sm: "h-8 px-2 text-xs",
    md: "h-9 px-2.5 text-sm",
  };

  const buttonSize = {
    sm: "w-6 h-6 text-xs",
    md: "w-7 h-7 text-sm",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center justify-between rounded border border-border bg-surface shadow-subtle",
        sizeClasses[size],
        className
      )}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={disabled || isMin}
        aria-label="Decrease quantity"
        className={cn(
          "inline-flex items-center justify-center rounded-sm text-stone-700 hover:bg-surface-muted hover:text-brand-orange transition-colors disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-orange",
          buttonSize[size]
        )}
      >
        &#8722;
      </button>
      <span
        aria-live="polite"
        className="w-8 text-center font-semibold text-stone-900 tabular-nums select-none"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        disabled={disabled || isMax}
        aria-label="Increase quantity"
        className={cn(
          "inline-flex items-center justify-center rounded-sm text-stone-700 hover:bg-surface-muted hover:text-brand-orange transition-colors disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-orange",
          buttonSize[size]
        )}
      >
        &#43;
      </button>
    </div>
  );
}
