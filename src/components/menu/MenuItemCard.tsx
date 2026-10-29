/**
 * MenuItemCard — displays a single catalog item with image, name,
 * description, price, and variation badges.
 */
import React from "react";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { VariationBadge } from "./VariationBadge";
import type { NormalizedMenuItem } from "@/types";

interface MenuItemCardProps {
  item: NormalizedMenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const showSinglePrice = item.variations.length <= 1;
  const hasMultipleVariations = item.variations.length > 1;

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
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl opacity-30">🍽️</span>
          </div>
        )}

        {/* Category label */}
        {item.categoryName && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-black/60 text-white backdrop-blur-sm">
            {item.categoryName}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4">
        <h3 className="font-serif font-bold text-stone-900 text-base sm:text-lg leading-snug mb-1.5">
          {item.name}
        </h3>

        {item.description && (
          <p className="text-xs sm:text-sm text-stone-500 leading-relaxed line-clamp-3 flex-1">
            {item.description}
          </p>
        )}

        {/* Variations */}
        {hasMultipleVariations && <VariationBadge variations={item.variations} />}

        {/* Price */}
        <div className="mt-3 pt-3 border-t border-border-subtle flex items-center justify-between">
          {showSinglePrice && item.priceAmount > 0 ? (
            <span className="font-serif font-bold text-brand-orange text-lg">
              {formatCurrency(item.priceAmount)}
            </span>
          ) : hasMultipleVariations ? (
            <span className="text-sm text-stone-500">
              From{" "}
              <span className="font-semibold text-brand-orange">
                {formatCurrency(Math.min(...item.variations.map((v) => v.priceAmount)))}
              </span>
            </span>
          ) : (
            <span className="text-sm text-stone-400 italic">Price on request</span>
          )}

          <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-orange/70">
            Pickup Only
          </span>
        </div>
      </div>
    </div>
  );
}
