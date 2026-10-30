/**
 * QuickMenuGlimpse — Server Component
 *
 * Fetches up to 5 items from the Finesse Touch Square catalog server-side.
 * Provides curated signature meals fallback to guarantee the top 5 meals
 * are always displayed with immediate "Add to Cart" functionality.
 */

import React from "react";
import Link from "next/link";
import { getMenuCatalog } from "@/lib/square-catalog";
import { siteConfig } from "@/config/site";
import { QuickMenuCard } from "./QuickMenuCard";
import type { NormalizedMenuItem } from "@/types";

const FALLBACK_TOP_5_MEALS: NormalizedMenuItem[] = [
  {
    id: "ft-top1-jollof",
    name: "Signature Party Jollof Rice",
    description:
      "Simmered in rich red pepper stew with aromatic bay leaves, thyme, and that authentic nostalgic firewood flavor.",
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
      "Slow-cooked ground melon seeds with garden spinach, seasoned stockfish, and tender savory beef stew.",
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
    categoryName: "Soups & Broths",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [
      { id: "var-peppersoup-reg", name: "Regular", priceAmount: 1800, currency: "USD" },
    ],
  },
  {
    id: "ft-top4-suya-dodo",
    name: "Sweet Plantains & Suya Chicken",
    description:
      "Caramelized golden sweet dodo paired with flame-grilled chicken tossed in authentic Yaji suya spice.",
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
      "Slow-braised tender bone-in goat meat in a deeply rich tomato, Scotch bonnet, and sweet bell pepper reduction.",
    priceAmount: 2400,
    currency: "USD",
    categoryName: "Chef Specials",
    imageUrl: "/images/catering-banquet.jpg",
    isAvailable: true,
    variations: [
      { id: "var-goat-reg", name: "Regular", priceAmount: 2400, currency: "USD" },
    ],
  },
];

export async function QuickMenuGlimpse() {
  const catalogState = await getMenuCatalog();

  let items =
    catalogState.status === "ok"
      ? catalogState.data.items.filter((i) => i.isAvailable).slice(0, 5)
      : [];

  // Guarantee top 5 best meals are always visible
  if (items.length === 0) {
    items = FALLBACK_TOP_5_MEALS;
  }

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {items.map((item) => (
          <QuickMenuCard key={item.id} item={item} />
        ))}
      </div>
      <div className="text-center pt-2">
        <Link
          href={siteConfig.links.orderOnline}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-brand-brown text-brand-brown text-xs font-bold uppercase tracking-[0.16em] hover:bg-brand-brown hover:text-white transition-all shadow-sm active:scale-95"
        >
          View Full Menu →
        </Link>
      </div>
    </div>
  );
}
