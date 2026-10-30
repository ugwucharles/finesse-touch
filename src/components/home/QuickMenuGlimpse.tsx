/**
 * QuickMenuGlimpse — Server Component
 *
 * Fetches menu catalog from Square and displays featured signature meals
 * in a sleek horizontal scrolling carousel matching the 5 Senses Cuisine design.
 */

import React from "react";
import { getMenuCatalog } from "@/lib/square-catalog";
import { QuickMenuCarousel } from "./QuickMenuCarousel";
import { FALLBACK_SIGNATURE_MEALS } from "@/data/demoMeals";
import type { NormalizedMenuItem } from "@/types";

export async function QuickMenuGlimpse() {
  const catalogState = await getMenuCatalog();

  let items =
    catalogState.status === "ok"
      ? catalogState.data.items.filter((i) => i.isAvailable).slice(0, 8)
      : [];

  if (items.length === 0) {
    items = FALLBACK_SIGNATURE_MEALS;
  }

  return <QuickMenuCarousel items={items} />;
}
