"use client";

import React, { useState } from "react";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import type { NormalizedMenuItem } from "@/types";

interface QuickMenuCardProps {
  item: NormalizedMenuItem;
  priority?: boolean;
}

export function QuickMenuCard({ item, priority = false }: QuickMenuCardProps) {
  const { addItem } = useCart();
  const defaultVariation = item.variations[0] || {
    id: "default",
    name: "Regular",
    priceAmount: item.priceAmount,
    currency: item.currency,
  };

  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({
      id: `${item.id}:${defaultVariation.id}`,
      itemId: item.id,
      variationId: defaultVariation.id,
      name: item.name,
      variationName: defaultVariation.name,
      unitPriceAmount: defaultVariation.priceAmount || item.priceAmount,
      currency: item.currency || "USD",
      imageUrl: item.imageUrl,
      quantity: 1,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1400);
  };

  return (
    <article className="group bg-white rounded-2xl p-3 sm:p-4 border border-stone-200/80 shadow-xs hover:shadow-md hover:border-brand-peach transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-3.5 sm:gap-4 w-full">
      {/* Thumbnail */}
      <div className="relative w-full sm:w-24 sm:h-24 md:w-28 md:h-28 aspect-[16/10] sm:aspect-square rounded-xl overflow-hidden shrink-0 bg-stone-100">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, 112px"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-stone-300">
            <span className="text-3xl">🍲</span>
          </div>
        )}
        {item.categoryName && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-sm sm:hidden">
            {item.categoryName}
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0 space-y-1.5 w-full">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif font-bold text-stone-900 text-sm sm:text-base leading-snug group-hover:text-brand-orange transition-colors line-clamp-1">
            {item.name}
          </h3>
          {item.categoryName && (
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-brand-peach/30 text-brand-brown shrink-0">
              {item.categoryName}
            </span>
          )}
        </div>

        {item.description && (
          <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        )}

        {/* Price & Action */}
        <div className="pt-1 flex items-center justify-between gap-3">
          <span className="font-serif font-bold text-brand-orange text-base sm:text-lg">
            {formatCurrency(defaultVariation.priceAmount || item.priceAmount)}
          </span>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`text-xs font-bold uppercase tracking-wider px-5 py-2 rounded-full transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange cursor-pointer shrink-0 ${
              isAdded
                ? "bg-brand-brown text-white"
                : "bg-brand-orange text-white hover:bg-brand-orange-hover hover:scale-105 active:scale-95 shadow-warm"
            }`}
          >
            {isAdded ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
