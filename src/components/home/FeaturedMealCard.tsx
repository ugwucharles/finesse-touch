import React from "react";
import Image from "next/image";
import type { DisplayMealItem } from "@/services/sensesCatalog";

interface FeaturedMealCardProps {
  item: DisplayMealItem;
}

export function FeaturedMealCard({ item }: FeaturedMealCardProps) {
  return (
    <article className="group flex flex-col rounded-xl border border-border bg-surface overflow-hidden shadow-subtle hover:shadow-warm hover:border-brand-peach transition-all duration-200">
      {/* Meal Image */}
      <div className="relative aspect-[4/3] w-full bg-stone-100 overflow-hidden">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
          <span className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-sm text-brand-peach text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-md">
            {item.categoryName}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-brand-orange transition-colors">
              {item.name}
            </h3>
            <span className="text-sm font-semibold text-brand-brown whitespace-nowrap">
              {item.formattedPrice}
            </span>
          </div>

          {item.description && (
            <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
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
