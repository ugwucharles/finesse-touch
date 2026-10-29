/**
 * VariationBadge — shows multiple variation names and prices.
 */
import React from "react";
import { formatCurrency } from "@/lib/utils";
import type { NormalizedVariation } from "@/types";

interface VariationBadgeProps {
  variations: NormalizedVariation[];
}

export function VariationBadge({ variations }: VariationBadgeProps) {
  if (variations.length <= 1) return null;

  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {variations.map((v) => (
        <span
          key={v.id}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-brand-peach/30 text-brand-brown border border-brand-peach/50"
        >
          {v.name}
          {v.priceAmount > 0 && (
            <span className="text-brand-orange font-semibold">
              {formatCurrency(v.priceAmount)}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
