"use client";

import React, { useState } from "react";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { useFoodDetail } from "@/context/FoodDetailContext";
import { Button } from "@/components/ui/Button";
import type { NormalizedMenuItem } from "@/types";

interface MenuItemCardProps {
  item: NormalizedMenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { addItem } = useCart();
  const { openFoodDetail } = useFoodDetail();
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

  const handleOpenDetail = () => {
    openFoodDetail(item);
  };

  const handleAddToCart = () => {
    if (item.modifierLists && item.modifierLists.length > 0) {
      openFoodDetail(item);
      return;
    }
    addItem({
      id: `${item.id}:${selectedVariation.id}`,
      itemId: item.id,
      variationId: selectedVariation.id,
      name: item.name,
      variationName: selectedVariation.name,
      unitPriceAmount: currentPrice,
      currency: item.currency || "USD",
      imageUrl: item.imageUrl,
      description: item.description,
      categoryName: item.categoryName,
      quantity: 1,
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1200);
  };

  return (
    <article className="group flex flex-col rounded-xl border border-border bg-surface overflow-hidden shadow-subtle hover:shadow-warm hover:border-brand-peach transition-all duration-200">
      {/* Meal Image with interactive tap (matches FeaturedMealCard) */}
      <button
        type="button"
        onClick={handleOpenDetail}
        aria-label={`View description for ${item.name}`}
        title="Tap image to view food description"
        className="relative aspect-[4/3] w-full bg-stone-100 overflow-hidden cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange block"
      >
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-surface to-surface-muted text-stone-300 p-4 text-center">
            <span className="text-3xl mb-1">🍲</span>
            <span className="text-xs font-serif text-stone-400">Authentic West African Dish</span>
          </div>
        )}

        {/* Category Pill */}
        {item.categoryName && (
          <span className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-sm text-brand-peach text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-md z-10">
            {item.categoryName}
          </span>
        )}

        {/* Tap indicator */}
        <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/65 text-white backdrop-blur-sm opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center gap-1">
          <span>🔍</span>
          <span>Details</span>
        </span>
      </button>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-3">
            <h3
              onClick={handleOpenDetail}
              className="font-serif text-base sm:text-lg font-bold text-stone-900 group-hover:text-brand-orange transition-colors cursor-pointer leading-snug line-clamp-1"
            >
              {item.name}
            </h3>
            <span className="text-sm font-semibold text-brand-brown whitespace-nowrap">
              {formatCurrency(currentPrice)}
            </span>
          </div>

          {item.description && (
            <p
              onClick={handleOpenDetail}
              className="text-xs text-stone-600 line-clamp-2 leading-relaxed cursor-pointer hover:text-stone-900 transition-colors"
            >
              {item.description}
            </p>
          )}
        </div>

        {/* Compact Variation Selection */}
        {hasMultipleVariations && (
          <div className="pt-2 border-t border-border-subtle flex flex-wrap gap-1.5" role="group" aria-label={`Options for ${item.name}`}>
            {variations.map((v) => {
              const isSelected = v.id === selectedVariationId;
              return (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedVariationId(v.id)}
                  className={`px-2.5 py-0.5 rounded-md text-[10px] font-medium transition-all cursor-pointer ${
                    isSelected
                      ? "bg-brand-brown text-white shadow-xs"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  {v.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Card Footer with Traditional indicator & Add to Cart button */}
        <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            <span className="hidden xs:inline sm:inline">Traditional Recipe</span>
          </div>

          <button
            type="button"
            aria-label={`Add ${item.name} (${selectedVariation.name}) to order`}
            onClick={handleAddToCart}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-sm flex items-center gap-1.5 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
              isAdded
                ? "bg-emerald-600 text-white"
                : "bg-brand-orange text-white hover:bg-brand-orange-hover shadow-warm"
            }`}
          >
            {isAdded ? (
              <>
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>Added</span>
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
