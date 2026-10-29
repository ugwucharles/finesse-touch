/**
 * MenuCategory — section header + grid of items for one category.
 */
import React from "react";
import { MenuItemCard } from "./MenuItemCard";
import type { NormalizedMenuItem, NormalizedCategory } from "@/types";

interface MenuCategoryProps {
  category: NormalizedCategory;
  items: NormalizedMenuItem[];
}

export function MenuCategory({ category, items }: MenuCategoryProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby={`category-${category.id}`} className="mb-14">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-6">
        <div>
          <h2
            id={`category-${category.id}`}
            className="font-serif font-bold text-2xl sm:text-3xl text-brand-brown leading-tight"
          >
            {category.name}
          </h2>
          <div className="h-0.5 w-12 bg-brand-orange mt-1.5 rounded-full" />
        </div>
      </div>

      {/* Items grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
