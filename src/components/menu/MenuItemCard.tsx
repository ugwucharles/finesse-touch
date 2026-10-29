"use client";

import React, { useState } from "react";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/Button";
import type { NormalizedMenuItem } from "@/types";

interface MenuItemCardProps {
  item: NormalizedMenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { addItem } = useCart();
  const variations = item.variations || [];
  const defaultVariation = variations[0] || {
    id: "default",
    name: "Regular",
    priceAmount: item.priceAmount,
    currency: item.currency,
  };

  const [selectedVariationId, setSelectedVariationId] = useState<string>(defaultVariation.id);
  const [isAdded, setIsAdded] = useState(false);

  const selectedVariation =
    variations.find((v) => v.id === selectedVariationId) || defaultVariation;

  const currentPrice = selectedVariation.priceAmount || item.priceAmount;
  const hasMultipleVariations = variations.length > 1;

  const handleAddToCart = () => {
    addItem({
      id: `${item.id}:${selectedVariation.id}`,
      itemId: item.id,
      variationId: selectedVariation.id,
      name: item.name,
      variationName: selectedVariation.name,
      unitPriceAmount: currentPrice,
      currency: item.currency || "USD",
      imageUrl: item.imageUrl,
      quantity: 1,
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1200);
  };

  return (
    <div className="group flex flex-col bg-surface rounded-xl border border-border overflow-hidden shadow-subtle hover:shadow-warm transition-shadow duration-300">
      {/* Image */}
      <div className="relative w-full aspect-[4/3] bg-brand-peach/20 overflow-hidden">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl opacity-30">🍽️</span>
          </div>
        )}

        {/* Category label */}
        {item.categoryName && (
          <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/60 text-white backdrop-blur-sm">
            {item.categoryName}
          </span>
        )}

        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-brand-brown/85 text-brand-peach backdrop-blur-sm">
          Pickup Only
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <h3 className="font-serif font-bold text-stone-900 text-base sm:text-lg leading-snug mb-1.5">
          {item.name}
        </h3>

        {item.description && (
          <p className="text-xs sm:text-sm text-stone-500 leading-relaxed line-clamp-3 mb-3 flex-1">
            {item.description}
          </p>
        )}

        {/* Interactive Variation Selection */}
        {hasMultipleVariations && (
          <div className="my-2.5 space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Select Option:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {variations.map((v) => {
                const isSelected = v.id === selectedVariationId;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariationId(v.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                      isSelected
                        ? "bg-brand-orange text-white shadow-subtle"
                        : "bg-surface-muted text-stone-700 hover:bg-brand-peach/30 border border-border-subtle"
                    }`}
                  >
                    <span>{v.name}</span>
                    <span className={isSelected ? "text-white/90" : "text-brand-orange font-semibold"}>
                      {formatCurrency(v.priceAmount)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Price & Add to Cart Footer */}
        <div className="mt-auto pt-3 border-t border-border-subtle flex items-center justify-between gap-3">
          <div>
            <span className="font-serif font-bold text-brand-orange text-lg sm:text-xl">
              {formatCurrency(currentPrice)}
            </span>
          </div>

          <Button
            size="sm"
            variant={isAdded ? "secondary" : "primary"}
            onClick={handleAddToCart}
            className="shrink-0 text-xs px-3 py-1.5 shadow-sm"
          >
            {isAdded ? "Added ✓" : "Add to Order"}
          </Button>
        </div>
      </div>
    </div>
  );
}
