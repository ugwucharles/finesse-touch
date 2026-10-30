"use client";

import React from "react";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { QuantityControl } from "@/components/commerce/QuantityControl";
import type { CartItem } from "@/types";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  compact?: boolean;
}

export function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
  compact = false,
}: CartItemRowProps) {
  const lineTotal = item.unitPriceAmount * item.quantity;

  return (
    <div
      className={`flex items-center border-b border-border-subtle last:border-b-0 ${
        compact ? "gap-3 py-2.5" : "gap-3.5 py-3"
      }`}
    >
      {/* Thumbnail */}
      <div
        className={`relative shrink-0 rounded-lg overflow-hidden bg-brand-peach/20 border border-border-subtle ${
          compact ? "h-12 w-12" : "h-16 w-16"
        }`}
      >
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes={compact ? "48px" : "64px"}
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-lg opacity-40">
            🍽️
          </div>
        )}
      </div>

      {/* Info & Quantity */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3
              className={`font-serif font-bold text-stone-900 leading-tight truncate ${
                compact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
              }`}
            >
              {item.name}
            </h3>
            {item.variationName && item.variationName !== "Regular" && (
              <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-medium bg-brand-peach/30 text-brand-brown">
                {item.variationName}
              </span>
            )}
          </div>
          <span
            className={`font-semibold text-stone-900 tabular-nums shrink-0 ${
              compact ? "text-xs sm:text-sm" : "text-sm"
            }`}
          >
            {formatCurrency(lineTotal)}
          </span>
        </div>

        <div className={`flex items-center justify-between gap-3 ${compact ? "mt-1.5" : "mt-2.5"}`}>
          <QuantityControl
            value={item.quantity}
            min={1}
            max={99}
            size="sm"
            onIncrement={() => onUpdateQuantity(item.id, item.quantity + 1)}
            onDecrement={() => onUpdateQuantity(item.id, item.quantity - 1)}
          />

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="text-[11px] text-stone-500 hover:text-status-error-text transition-colors underline-offset-2 hover:underline p-1"
            aria-label={`Remove ${item.name} from cart`}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
