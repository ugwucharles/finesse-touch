/**
 * QuickMenuGlimpse — Server Component
 *
 * 2-column layout:
 * - Left: Sticky Section narrative & Full Menu action
 * - Right (by the side): Vertically scrollable feed of the top 5 best meals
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
      "Slow braised tender bone in goat meat in a deeply rich tomato, Scotch bonnet, and sweet bell pepper reduction.",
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

  if (items.length === 0) {
    items = FALLBACK_TOP_5_MEALS;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left Column: Heading & Ordering Guide */}
      <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
            Today&apos;s Signature Plates
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight">
            Top 5 Best Meals
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Handcrafted daily in our Dallas kitchen. Tap &ldquo;Add to Cart&rdquo; on any dish to prepare your order for quick storefront pickup.
          </p>
        </div>

        {/* Feature bullets (no hyphens) */}
        <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-stone-700">
          <p className="flex items-center gap-2 font-medium">
            <span className="text-brand-orange">✦</span>
            <span>Storefront pickup at 1499 Regal Row suite #107</span>
          </p>
          <p className="flex items-center gap-2 font-medium">
            <span className="text-brand-orange">✦</span>
            <span>Carefully sourced Nigerian seasonings and spices</span>
          </p>
          <p className="flex items-center gap-2 font-medium">
            <span className="text-brand-orange">✦</span>
            <span>Secure 256 bit encrypted checkout by Square</span>
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-start gap-3">
          <Link
            href={siteConfig.links.orderOnline}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-brand-brown text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-brown-hover hover:scale-105 active:scale-95 transition-all shadow-sm"
          >
            <span>View Full Menu</span>
            <span>&rarr;</span>
          </Link>
        </div>

        {/* Scroll indicator for the side list */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-stone-400 pt-2">
          <span className="animate-bounce">↓</span>
          <span>Scroll side list to explore all 5 signature meals</span>
        </div>
      </div>

      {/* Right Column: Vertically Scrollable List by the Side */}
      <div className="lg:col-span-7">
        <div className="max-h-[620px] overflow-y-auto space-y-4 pr-1 sm:pr-3 overscroll-contain rounded-2xl">
          {items.map((item, idx) => (
            <QuickMenuCard key={item.id} item={item} priority={idx < 2} />
          ))}
        </div>
        <p className="text-center text-xs text-stone-400 mt-4 lg:hidden">
          Scroll down to explore all 5 signature plates
        </p>
      </div>
    </div>
  );
}
