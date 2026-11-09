"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { QuickMenuCard } from "@/components/home/QuickMenuCard";
import { DEMO_MENU_ITEMS } from "@/data/demoMeals";
import { LocationIcon, PhoneIcon, BowlIcon, XIcon } from "@/components/ui/Icons";
import type { NormalizedMenuItem } from "@/types";

export interface MenuPageViewProps {
  initialItems?: NormalizedMenuItem[];
  initialCategories?: Array<{ id: string; name: string }>;
}

export function MenuPageView({ initialItems }: MenuPageViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Combine provided items or fallback catalog
  const allItems = useMemo(() => {
    if (initialItems && initialItems.length > 0) {
      return initialItems;
    }
    return DEMO_MENU_ITEMS;
  }, [initialItems]);

  // Extract unique active category names that actually contain meals, ordered logically
  const categories = useMemo(() => {
    const catSet = new Set<string>();
    allItems.forEach((i) => {
      if (i.categoryName) catSet.add(i.categoryName);
    });
    const getCategoryPriority = (name: string) => {
      const lower = name.toLowerCase();
      if (lower.includes("catering")) {
        if (lower.includes("meal") || lower.includes("rice")) return 61;
        if (lower.includes("soup") && !lower.includes("pepper")) return 62;
        if (lower.includes("stew") || lower.includes("sauce")) return 63;
        if (lower.includes("protein")) return 64;
        if (lower.includes("pepper")) return 65;
        if (lower.includes("chop") || lower.includes("starter") || lower.includes("platter")) return 66;
        return 68;
      }
      if (lower.includes("takeout") || lower.includes("rice") || lower.includes("main")) return 10;
      if (lower.includes("soup")) return 20;
      if (lower.includes("protein") || lower.includes("grill")) return 30;
      if (lower.includes("side")) return 40;
      if (lower.includes("drink") || lower.includes("beverage")) return 50;
      return 45;
    };
    const sorted = Array.from(catSet).sort((a, b) => getCategoryPriority(a) - getCategoryPriority(b));
    return ["All Dishes", ...sorted];
  }, [allItems]);

  // Filter items by category and search
  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" ||
        selectedCategory === "All Dishes" ||
        (item.categoryName && item.categoryName.toLowerCase() === selectedCategory.toLowerCase());

      const matchesSearch =
        searchQuery.trim() === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.categoryName && item.categoryName.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [allItems, selectedCategory, searchQuery]);

  const isShowingAll =
    (selectedCategory === "all" || selectedCategory === "All Dishes") &&
    searchQuery.trim() === "";

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[340px] md:min-h-[400px] bg-[#12100E] text-white flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <Image
            src="/images/hero-jollof.jpg"
            alt="Finesse Touch Catering Menu Presentation"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-transparent" />
        <Container size="wide" className="relative z-10 py-16 sm:py-20">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
              Full Menu Daily Kitchen and Takeout
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Handcrafted Nigerian Meals. <br />
              <span className="italic font-normal text-brand-peach">All in One Place.</span>
            </h1>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Explore our full collection of slow simmered party jollof rice, savory native soups,
              spiced grilled meats, and traditional favorites prepared fresh daily for storefront pickup in Dallas.
            </p>

            {/* Storefront Info Strip */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-stone-200">
              <span className="flex items-center gap-1.5">
                <LocationIcon className="w-3.5 h-3.5 text-brand-orange" />
                <span>{siteConfig.location}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <PhoneIcon className="w-3.5 h-3.5 text-brand-orange" />
                <span>{siteConfig.phoneDisplay}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-brand-orange">✦</span> Square Encrypted Checkout
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. STICKY CATEGORY FILTER BAR */}
      <div className="sticky top-[68px] sm:top-[72px] z-40 bg-[#FDFBF7] pt-2.5 pb-3 border-b border-stone-200/80 shadow-xs">
        <Container size="wide">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {/* Horizontal Filter Pill Tabs */}
            <div
              className="flex items-center gap-2 overflow-x-auto px-1.5 py-1 -mx-1.5 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="tablist"
              aria-label="Filter dishes by category"
            >
              {categories.map((cat) => {
                const isActive =
                  selectedCategory.toLowerCase() === cat.toLowerCase() ||
                  (cat === "All Dishes" && selectedCategory === "all");
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat === "All Dishes" ? "all" : cat)}
                    className={`shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                      isActive
                        ? "bg-brand-orange text-white shadow-warm scale-[1.02]"
                        : "bg-white text-stone-700 border border-stone-200/90 hover:border-brand-orange hover:text-brand-orange"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Live Search Input */}
            <div className="relative shrink-0 w-full sm:w-64" role="search">
              <label htmlFor="menu-search" className="sr-only">
                Search dishes and soups
              </label>
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes or soups..."
                aria-label="Search dishes and soups"
                className="w-full px-4 py-2 pl-9 rounded-full text-xs bg-white border border-stone-200 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
              />
              <svg
                className="w-4 h-4 text-stone-400 absolute left-3 top-2.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search input"
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700"
                >
                  <XIcon className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </Container>
      </div>

      {/* 3. MENU ITEMS GRID (Compact Featured Menu Meal Cards) */}
      <section className="py-10 sm:py-14">
        <Container size="wide">
          {filteredItems.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-stone-200/80 p-8 max-w-lg mx-auto space-y-4">
              <div className="w-16 h-16 rounded-full bg-brand-peach/30 text-brand-orange mx-auto flex items-center justify-center">
                <BowlIcon className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">No Dishes Found</h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                We couldn&apos;t find any items matching &ldquo;{searchQuery}&rdquo;. Try another search term or reset filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="px-6 py-2.5 rounded-full bg-brand-orange text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-orange-hover shadow-sm transition-all"
              >
                View All Dishes
              </button>
            </div>
          ) : isShowingAll && categories.length > 2 ? (
            <div className="space-y-12">
              {categories
                .filter((cat) => cat !== "All Dishes")
                .map((cat) => {
                  const groupItems = filteredItems.filter(
                    (item) => item.categoryName && item.categoryName.toLowerCase() === cat.toLowerCase()
                  );
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={cat}>
                      <div className="flex items-center gap-4 mb-5">
                        <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
                          {cat}
                        </h2>
                        <div className="flex-1 h-px bg-stone-200/90" />
                      </div>
                      {cat.toLowerCase().includes("catering") && cat.toLowerCase().includes("soup") && (
                        <div className="mb-4 p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs text-stone-800">
                          <strong>Notice:</strong> Some of our Soups come with beef tripe, Cowskin, and Smoked fish. Please let us know about any special diets or allergies. Prices may change depending on the market.
                        </div>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                        {groupItems.map((item, idx) => (
                          <QuickMenuCard key={item.id} item={item} priority={idx < 3} fullWidth />
                        ))}
                      </div>
                    </div>
                  );
                })}
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                    {selectedCategory === "all" || selectedCategory === "All Dishes"
                      ? "All Menu Selections"
                      : selectedCategory}
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Showing {filteredItems.length} delicious {filteredItems.length === 1 ? "dish" : "dishes"}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {filteredItems.map((item, idx) => (
                  <QuickMenuCard key={item.id} item={item} priority={idx < 6} fullWidth />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 4. EVENT CATERING PROMO BANNER */}
      <section className="py-16 bg-[#F6EFE5] border-t border-stone-200">
        <Container size="wide">
          <div className="rounded-3xl bg-brand-brown text-white p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-peach">
              Looking for Event Catering?
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold leading-tight">
              Party Pans and Full Service Banquets
            </h2>
            <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              We cater weddings, corporate conferences, milestone birthdays, and family reunions across Dallas Fort Worth.
              Inquire about customized buffet spreads and chef attended live stations.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={siteConfig.links.catering}
                className="px-8 py-3.5 rounded-full bg-brand-orange text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-orange-hover hover:scale-105 active:scale-95 transition-all shadow-warm"
              >
                Explore Catering Services
              </Link>
              <a
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                className="px-8 py-3.5 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-wider hover:bg-white/20 transition-all border border-white/30"
              >
                Call: {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
