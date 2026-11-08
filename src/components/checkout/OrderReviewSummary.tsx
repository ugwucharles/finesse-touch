"use client";

import React from "react";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { useFoodDetail } from "@/context/FoodDetailContext";
import { UtensilsIcon, LocationIcon } from "@/components/ui/Icons";
import type { CartItem } from "@/types";

interface OrderReviewSummaryProps {
  items: CartItem[];
  subtotalAmount: number;
}

export function OrderReviewSummary({ items, subtotalAmount }: OrderReviewSummaryProps) {
  const { openFoodDetail } = useFoodDetail();

  const handleOpenDetail = (item: CartItem) => {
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
    <div className="bg-surface rounded-xl border border-border p-6 shadow-subtle space-y-5">
      <div className="border-b border-border-subtle pb-3">
        <h2 className="font-serif font-bold text-lg text-brand-brown">
          Order Items ({items.reduce((s, i) => s + i.quantity, 0)})
        </h2>
        <p className="text-xs text-stone-500 mt-0.5">
          Prepared freshly in our Dallas kitchen.
        </p>
      </div>

      {/* Item List */}
      <div className="divide-y divide-border-subtle max-h-72 overflow-y-auto pr-1">
        {items.map((item) => (
          <div key={item.id} className="py-3 flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => handleOpenDetail(item)}
                aria-label={`View description for ${item.name}`}
                title="Tap image to view food description"
                className="relative h-12 w-12 shrink-0 rounded overflow-hidden bg-brand-peach/20 border border-border-subtle cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange hover:border-brand-orange transition-all group/item"
              >
                {item.imageUrl ? (
                  <Image src={item.imageUrl} alt={item.name} fill sizes="48px" className="object-cover group-hover/item:scale-[1.03] transition-transform duration-300" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-brand-orange/40">
                    <UtensilsIcon className="w-5 h-5" />
                  </div>
                )}
              </button>
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => handleOpenDetail(item)}
                  className="font-semibold text-stone-900 truncate hover:text-brand-orange transition-colors text-left block w-full cursor-pointer"
                >
                  {item.name}
                </button>
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <span>Qty: {item.quantity}</span>
                  {item.variationName && item.variationName !== "Regular" && (
                    <span>&bull; {item.variationName}</span>
                  )}
                </div>
                {item.optionsSummary && (
                  <p className="text-[11px] text-brand-orange font-medium mt-0.5 line-clamp-2">
                    {item.optionsSummary}
                  </p>
                )}
              </div>
            </div>

            <span className="font-semibold text-stone-900 tabular-nums shrink-0">
              {formatCurrency(item.unitPriceAmount * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      {/* Pickup Storefront Callout */}
      <div className="p-4 rounded-lg bg-surface-muted border border-border-subtle text-xs text-stone-600 space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-brand-brown">
          <LocationIcon className="w-4 h-4 text-brand-orange" />
          <span>Pickup Storefront</span>
        </div>
        <p className="font-medium text-stone-900">{siteConfig.location}</p>
        <p className="text-[11px] text-stone-500">Payment completed securely via Square before pickup.</p>
      </div>

      {/* Totals */}
      <div className="space-y-2 border-t border-border-subtle pt-4 text-sm">
        <div className="flex items-center justify-between text-stone-600">
          <span>Subtotal</span>
          <span className="font-semibold text-stone-900 tabular-nums">
            {formatCurrency(subtotalAmount)}
          </span>
        </div>
        <div className="flex items-center justify-between text-stone-600">
          <span>Pickup Fee</span>
          <span className="text-status-success-text font-medium">Free</span>
        </div>
        <div className="border-t border-border-subtle pt-2 flex items-center justify-between text-lg font-bold text-brand-brown">
          <span>Total</span>
          <span className="text-xl text-brand-orange tabular-nums">
            {formatCurrency(subtotalAmount)}
          </span>
        </div>
      </div>
    </div>
  );
}
