"use client";

import React, { useState } from "react";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { useFoodDetail } from "@/context/FoodDetailContext";
import { useMealOverrides } from "@/hooks/useMealOverrides";
import type { NormalizedMenuItem } from "@/types";

interface QuickMenuCardProps {
  item: NormalizedMenuItem;
  priority?: boolean;
  fullWidth?: boolean;
}

export function QuickMenuCard({ item, priority = false, fullWidth = false }: QuickMenuCardProps) {
  const { addItem } = useCart();
  const { openFoodDetail } = useFoodDetail();
  const overrides = useMealOverrides();
  const effectiveImageUrl = overrides[item.id] || item.imageUrl;

  const defaultVariation = item.variations?.[0] || {
    id: "default",
    name: "Regular",
    priceAmount: item.priceAmount,
    currency: item.currency,
  };

  const [isAdded, setIsAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleOpenDetail = (e: React.MouseEvent) => {
    e.stopPropagation();
    openFoodDetail({
      ...item,
      imageUrl: effectiveImageUrl,
    });
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    const isAyamaseOrOfada = Boolean(
      item && (
        /\b(ayamase|ofada)\b/i.test(item.name || "") ||
        /\b(ayamase|ofada)\b/i.test(item.description || "")
      )
    );
    const effectiveModifierLists = (item.modifierLists || []).filter(
      (l) => !(isAyamaseOrOfada && /spice|heat\s*level|pepper\s*level/i.test(l.name))
    );
    if (effectiveModifierLists.length > 0) {
      openFoodDetail({
        ...item,
        imageUrl: effectiveImageUrl,
      });
      return;
    }
    addItem({
      id: `${item.id}:${defaultVariation.id}`,
      itemId: item.id,
      variationId: defaultVariation.id,
      name: item.name,
      variationName: defaultVariation.name,
      unitPriceAmount: defaultVariation.priceAmount || item.priceAmount,
      currency: item.currency || "USD",
      imageUrl: effectiveImageUrl,
      description: item.description,
      categoryName: item.categoryName,
      quantity: 1,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1400);
  };

  return (
    <div
      onClick={handleOpenDetail}
      className={`${
        fullWidth
          ? "w-full"
          : "w-[285px] sm:w-[325px] md:w-[350px] shrink-0 snap-start"
      } bg-white rounded-2xl p-3 sm:p-3.5 shadow-xs hover:shadow-md transition-all duration-300 border border-stone-200/90 flex gap-3 sm:gap-3.5 items-center group relative cursor-pointer`}
    >
      {/* Thumbnail with interactive tap */}
      <button
        type="button"
        onClick={handleOpenDetail}
        aria-label={`View description for ${item.name}`}
        title="Tap to view food description"
        className="relative shrink-0 rounded-xl overflow-hidden bg-stone-100 w-[72px] h-[72px] sm:w-[80px] sm:h-[80px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
      >
        {effectiveImageUrl && !imgError ? (
          <Image
            src={effectiveImageUrl}
            alt={item.name}
            fill
            priority={priority}
            sizes="80px"
            onError={() => setImgError(true)}
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#FDFBF7] to-amber-50/70 flex items-center justify-center p-1.5">
            <Image
              src="/images/logo.png"
              alt={item.name}
              width={72}
              height={72}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
      </button>

      {/* Details */}
      <div className="flex-1 min-w-0 pr-1 space-y-0.5 sm:space-y-1">
        <h3 className="text-xs sm:text-sm font-bold text-stone-900 leading-snug line-clamp-1 sm:line-clamp-2 group-hover:text-brand-orange transition-colors">
          {item.name}
        </h3>
        {item.description && (
          <p className="text-[10px] sm:text-xs text-stone-600 line-clamp-1 leading-relaxed">
            {item.description}
          </p>
        )}
        <p className="text-xs sm:text-sm font-black text-brand-orange">
          {formatCurrency(defaultVariation.priceAmount || item.priceAmount)}
        </p>
      </div>

      {/* Quick Add Pill Button */}
      <button
        type="button"
        onClick={handleAddToCart}
        aria-label={`Add ${item.name} to cart`}
        className={`shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all shadow-xs hover:scale-105 active:scale-95 cursor-pointer ${
          isAdded
            ? "bg-emerald-600 text-white"
            : "bg-brand-orange text-white hover:bg-brand-orange-hover shadow-brand-orange/20"
        }`}
      >
        {isAdded ? (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        )}
      </button>
    </div>
  );
}
