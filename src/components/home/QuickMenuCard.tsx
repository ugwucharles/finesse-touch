"use client";

import React, { useState } from "react";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import type { NormalizedMenuItem } from "@/types";

interface QuickMenuCardProps {
  item: NormalizedMenuItem;
}

export function QuickMenuCard({ item }: QuickMenuCardProps) {
  const { addItem } = useCart();
  const defaultVariation = item.variations[0] || {
    id: "default",
    name: "Regular",
    priceAmount: item.priceAmount,
    currency: item.currency,
  };

  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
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
    <article className="group flex flex-col bg-white rounded-2xl border border-stone-100 overflow-hidden shadow-sm hover:shadow-md hover:border-brand-peach transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full bg-brand-peach/10 overflow-hidden">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl opacity-20">🍽️</span>
          </div>
        )}
        {item.categoryName && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/55 text-white backdrop-blur-sm">
            {item.categoryName}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 space-y-3">
        <div className="flex-1">
          <h3 className="font-serif font-bold text-stone-900 text-base leading-snug group-hover:text-brand-orange transition-colors">
            {item.name}
          </h3>
          {item.description && (
            <p className="mt-1 text-xs text-stone-500 line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-100">
          <span className="font-bold text-brand-orange text-base">
            {formatCurrency(defaultVariation.priceAmount || item.priceAmount)}
          </span>
          <button
            type="button"
            onClick={handleAddToCart}
            className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange cursor-pointer ${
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
