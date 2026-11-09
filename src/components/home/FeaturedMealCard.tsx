"use client";

import React from "react";
import Image from "next/image";
import { useFoodDetail } from "@/context/FoodDetailContext";
import { SearchIcon } from "@/components/ui/Icons";
import type { DisplayMealItem } from "@/services/sensesCatalog";

interface FeaturedMealCardProps {
  item: DisplayMealItem;
}

export function FeaturedMealCard({ item }: FeaturedMealCardProps) {
  const { openFoodDetail } = useFoodDetail();

  const handleOpenDetail = () => {
    const priceAmount = Math.round(parseFloat(item.formattedPrice.replace(/[^0-9.]/g, "")) * 100) || 0;
    openFoodDetail({
      id: item.id,
      name: item.name,
      description: item.description,
      imageUrl: item.imageUrl,
      priceAmount,
      currency: "USD",
      categoryName: item.categoryName,
    });
  };

  return (
    <article className="group flex flex-col rounded-xl border border-border bg-surface overflow-hidden shadow-subtle hover:shadow-warm hover:border-brand-peach transition-all duration-200">
      {/* Meal Image with interactive tap */}
      <button
        type="button"
        onClick={handleOpenDetail}
        aria-label={`View description for ${item.name}`}
        title="Tap image to view food description"
        className="relative aspect-square w-full bg-stone-100 overflow-hidden cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange block"
      >
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#FDFBF7] to-amber-50/70 p-6 text-center">
            <Image
              src="/images/logo.png"
              alt={item.name}
              width={140}
              height={70}
              className="w-36 h-20 object-contain"
            />
          </div>
        )}

        {/* Category Pill */}
        {item.categoryName && (
          <span className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-sm text-brand-peach text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-md z-10">
            {item.categoryName}
          </span>
        )}

        {/* Hover hint */}
        <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/65 text-white backdrop-blur-sm opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center gap-1">
          <SearchIcon className="w-3 h-3" />
          <span>Details</span>
        </span>
      </button>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-3">
            <h3
              onClick={handleOpenDetail}
              className="font-serif text-lg font-bold text-stone-900 group-hover:text-brand-orange transition-colors cursor-pointer"
            >
              {item.name}
            </h3>
            <span className="text-sm font-semibold text-brand-brown whitespace-nowrap">
              {item.formattedPrice}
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

        {/* Display-only footer indicator */}
        <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-[11px] text-stone-500">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            <span>Traditional Recipe</span>
          </span>
          <span className="text-stone-400">Authentic Nigerian Spices</span>
        </div>
      </div>
    </article>
  );
}
