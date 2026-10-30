/**
 * QuickMenuGlimpse — Server Component
 *
 * Fetches menu catalog from Square and displays featured signature meals
 * in a sleek horizontal scrolling carousel matching the 5 Senses Cuisine design.
 */

import React from "react";
import { getMenuCatalog } from "@/lib/square-catalog";
import { QuickMenuCarousel } from "./QuickMenuCarousel";
import type { NormalizedMenuItem } from "@/types";

const FALLBACK_SIGNATURE_MEALS: NormalizedMenuItem[] = [
  {
    id: "ft-top1-jollof",
    name: "Signature Party Jollof Rice",
    description:
      "Simmered in rich red pepper stew with aromatic bay leaves, thyme, and authentic nostalgic firewood flavor.",
    priceAmount: 1600,
    currency: "USD",
    categoryName: "Rice Specialties",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [
      { id: "var-jollof-reg", name: "Regular", priceAmount: 1600, currency: "USD" },
    ],
  },
  {
    id: "ft-top2-egusi",
    name: "Traditional Egusi Soup",
    description:
      "Slow cooked ground melon seeds with garden spinach, seasoned stockfish, and tender savory beef stew.",
    priceAmount: 2200,
    currency: "USD",
    categoryName: "Native Soups",
    imageUrl: "/images/catering-banquet.jpg",
    isAvailable: true,
    variations: [
      { id: "var-egusi-reg", name: "Regular", priceAmount: 2200, currency: "USD" },
    ],
  },
  {
    id: "ft-top3-peppersoup",
    name: "Aromatic Pepper Soup",
    description:
      "Comforting broth infused with authentic West African spices, uda, calabash nutmeg, and tender protein.",
    priceAmount: 1800,
    currency: "USD",
    categoryName: "Soups and Broths",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [
      { id: "var-peppersoup-reg", name: "Regular", priceAmount: 1800, currency: "USD" },
    ],
  },
  {
    id: "ft-top4-suya-dodo",
    name: "Sweet Plantains and Suya Chicken",
    description:
      "Caramelized golden sweet dodo paired with flame grilled chicken tossed in authentic Yaji suya spice.",
    priceAmount: 1750,
    currency: "USD",
    categoryName: "Grilled Specials",
    imageUrl: "/images/grilled-protein.jpg",
    isAvailable: true,
    variations: [
      { id: "var-suya-reg", name: "Regular", priceAmount: 1750, currency: "USD" },
    ],
  },
  {
    id: "ft-top5-goat-stew",
    name: "Native Goat Meat Stew",
    description:
      "Slow braised tender bone in goat meat in deeply rich tomato, Scotch bonnet, and sweet bell pepper reduction.",
    priceAmount: 2400,
    currency: "USD",
    categoryName: "Chef Specials",
    imageUrl: "/images/catering-banquet.jpg",
    isAvailable: true,
    variations: [
      { id: "var-goat-reg", name: "Regular", priceAmount: 2400, currency: "USD" },
    ],
  },
  {
    id: "ft-top6-fried-rice",
    name: "Special Fried Rice and Spiced Turkey",
    description:
      "Wok tossed seasoned rice with fresh sweet vegetables paired with succulent peppered golden turkey.",
    priceAmount: 1900,
    currency: "USD",
    categoryName: "Rice Specialties",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [
      { id: "var-friedrice-reg", name: "Regular", priceAmount: 1900, currency: "USD" },
    ],
  },
];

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
