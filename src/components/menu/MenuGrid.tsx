/**
 * MenuGrid — renders all categories and their items.
 * Also renders uncategorized items at the end.
 */
import React from "react";
import { MenuCategory } from "./MenuCategory";
import { MenuItemCard } from "./MenuItemCard";
import type { MenuCatalogData } from "@/types";

interface MenuGridProps {
  data: MenuCatalogData;
}

export function MenuGrid({ data }: MenuGridProps) {
  const { categories, items } = data;

  // Group items by category
  const itemsByCategory = new Map<string, typeof items>();
  const uncategorized: typeof items = [];

  for (const item of items) {
    if (item.categoryId) {
      const existing = itemsByCategory.get(item.categoryId) ?? [];
      existing.push(item);
      itemsByCategory.set(item.categoryId, existing);
    } else {
      uncategorized.push(item);
    }
  }

  // Only render categories that have items
  const activeCategories = categories.filter((c) =>
    (itemsByCategory.get(c.id) ?? []).length > 0
  );

  return (
    <div>
      {activeCategories.map((category) => (
        <MenuCategory
          key={category.id}
          category={category}
          items={itemsByCategory.get(category.id) ?? []}
        />
      ))}

      {/* Uncategorized items */}
      {uncategorized.length > 0 && (
        <section className="mb-14">
          <div className="flex items-center gap-4 mb-6">
            <div>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-brand-brown leading-tight">
                More Items
              </h2>
              <div className="h-0.5 w-12 bg-brand-orange mt-1.5 rounded-full" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {uncategorized.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
