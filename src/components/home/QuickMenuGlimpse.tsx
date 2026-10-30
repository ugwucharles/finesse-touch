/**
 * QuickMenuGlimpse — Server Component
 *
 * Fetches up to 5 items from the Finesse Touch Square catalog server-side
 * and renders quick menu cards with Add to Cart functionality.
 * Falls back gracefully when catalog is not yet configured.
 */

import React from "react";
import Link from "next/link";
import { getMenuCatalog } from "@/lib/square-catalog";
import { siteConfig } from "@/config/site";
import { QuickMenuCard } from "./QuickMenuCard";

export async function QuickMenuGlimpse() {
  const catalogState = await getMenuCatalog();

  const items =
    catalogState.status === "ok"
      ? catalogState.data.items.filter((i) => i.isAvailable).slice(0, 5)
      : [];

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-200 p-10 text-center max-w-xl mx-auto space-y-4 bg-stone-50/60">
        <span className="text-4xl">🍲</span>
        <h3 className="font-serif text-xl font-bold text-stone-900">
          Fresh Menu Coming Soon
        </h3>
        <p className="text-sm text-stone-500 leading-relaxed">
          Our menu updates directly from our kitchen catalog. In the meantime, reach out
          to hear today&apos;s fresh selections.
        </p>
        <Link
          href={siteConfig.links.orderOnline}
          className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-brand-orange text-white text-sm font-semibold hover:bg-brand-orange/90 transition-colors shadow-sm"
        >
          View Full Menu →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        {items.map((item) => (
          <QuickMenuCard key={item.id} item={item} />
        ))}
      </div>
      <div className="text-center pt-2">
        <Link
          href={siteConfig.links.orderOnline}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-brand-brown text-brand-brown text-sm font-semibold hover:bg-brand-brown hover:text-white transition-colors"
        >
          See Full Menu →
        </Link>
      </div>
    </div>
  );
}
