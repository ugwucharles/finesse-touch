"use client";

import React from "react";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { QuantityControl } from "@/components/commerce/QuantityControl";
import { useFoodDetail } from "@/context/FoodDetailContext";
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
  const { openFoodDetail } = useFoodDetail();

  const handleOpenDetail = () => {
    openFoodDetail({
      id: item.itemId,
      name: item.name,
      description: item.description,
      imageUrl: item.imageUrl,
      priceAmount: item.unitPriceAmount,
      currency: item.currency,
      variationName: item.variationName,
      categoryName: item.categoryName,
    });
  };

  return (
    <div
      className={`flex items-center border-b border-border-subtle last:border-b-0 ${
        compact ? "gap-3 py-2.5" : "gap-3.5 py-3"
      }`}
    >
      {/* Thumbnail with interactive tap to view food description */}
      <button
        type="button"
        onClick={handleOpenDetail}
        aria-label={`View description for ${item.name}`}
        title="Tap to view food description"
        className={`relative shrink-0 rounded-lg overflow-hidden bg-brand-peach/20 border border-border-subtle group/thumb cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange hover:border-brand-orange transition-all ${
          compact ? "h-12 w-12" : "h-16 w-16"
        }`}
      >
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes={compact ? "48px" : "64px"}
            className="object-cover group-hover/thumb:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#FDFBF7] p-1">
            <Image
              src="/images/logo.png"
              alt={item.name}
              width={48}
              height={48}
              className="w-full h-full object-contain"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover/thumb:bg-black/15 transition-colors flex items-center justify-center">
          <span className="opacity-0 group-hover/thumb:opacity-100 transition-opacity text-[10px] bg-black/70 text-white rounded px-1 font-semibold">
            Info
          </span>
        </div>
      </button>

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
            {item.optionsSummary && (
              <p className="mt-1 text-[11px] text-brand-orange font-medium line-clamp-2 leading-tight">
                {item.optionsSummary}
              </p>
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
