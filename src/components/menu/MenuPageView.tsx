"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import { useFoodDetail } from "@/context/FoodDetailContext";
import { DEMO_MENU_ITEMS } from "@/data/demoMeals";
import type { NormalizedMenuItem } from "@/types";

export interface MenuPageViewProps {
  initialItems?: NormalizedMenuItem[];
  initialCategories?: Array<{ id: string; name: string }>;
}




export function MenuPageView({ initialItems, initialCategories }: MenuPageViewProps) {
  const { addItem } = useCart();
  const { openFoodDetail } = useFoodDetail();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [addedItemId, setAddedItemId] = useState<string | null>(null);
  const [selectedVariations, setSelectedVariations] = useState<Record<string, number>>({});

  // Combine provided items or fallback catalog
  const allItems = useMemo(() => {
    if (initialItems && initialItems.length > 0) {
      return initialItems;
    }
    return DEMO_MENU_ITEMS;
  }, [initialItems]);

  // Extract unique active category names that actually contain meals
  const categories = useMemo(() => {
    const catSet = new Set<string>();
    allItems.forEach((i) => {
      if (i.categoryName) catSet.add(i.categoryName);
    });
    return ["All Dishes", ...Array.from(catSet)];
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

  const handleAddToCart = (item: NormalizedMenuItem, variationIndex = 0) => {
    const variation = item.variations[variationIndex] || {
      id: "default",
      name: "Regular",
      priceAmount: item.priceAmount,
      currency: item.currency,
    };

    addItem({
      id: `${item.id}:${variation.id}`,
      itemId: item.id,
      variationId: variation.id,
      name: item.name,
      variationName: variation.name,
      unitPriceAmount: variation.priceAmount || item.priceAmount,
      currency: item.currency || "USD",
      imageUrl: item.imageUrl,
      description: item.description,
      categoryName: item.categoryName,
      quantity: 1,
    });

    setAddedItemId(item.id);
    setTimeout(() => {
      setAddedItemId(null);
    }, 1400);
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      {/* 1. HERO SECTION (5 SENSES DESIGN INSPIRATION) */}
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
                <span className="text-brand-orange">📍</span> {siteConfig.location}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-brand-orange">📞</span> {siteConfig.phoneDisplay}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-brand-orange">✦</span> Square Encrypted Checkout
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. STICKY CATEGORY FILTER BAR */}
      <div className="sticky top-20 z-40 bg-[#FDFBF7]/95 backdrop-blur-md py-3.5 border-b border-stone-200/80 shadow-xs">
        <Container size="wide">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {/* Horizontal Filter Pill Tabs */}
            <div
              className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700 text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </Container>
      </div>

      {/* 3. MENU ITEMS GRID */}
      <section className="py-12 sm:py-16">
        <Container size="wide">
          {/* Header count indicator */}
          <div className="flex items-center justify-between mb-8">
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

          {filteredItems.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-stone-200/80 p-8 max-w-lg mx-auto space-y-4">
              <span className="text-4xl">🍲</span>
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
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
              {filteredItems.map((item, idx) => {
                const selectedVarIdx = selectedVariations[item.id] ?? 0;
                const activeVar = item.variations[selectedVarIdx] || item.variations[0] || {
                  id: "default",
                  name: "Regular",
                  priceAmount: item.priceAmount,
                  currency: item.currency,
                };
                const isAdded = addedItemId === item.id;
                const hasMultipleVariations = item.variations && item.variations.length > 1;

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col rounded-xl border border-border bg-surface overflow-hidden shadow-subtle hover:shadow-warm hover:border-brand-peach transition-all duration-200"
                  >
                    {/* Meal Image with interactive tap (matches FeaturedMealCard) */}
                    <button
                      type="button"
                      onClick={() => openFoodDetail(item)}
                      aria-label={`View description for ${item.name}`}
                      title="Tap image to view food description"
                      className="relative aspect-[4/3] w-full bg-stone-100 overflow-hidden cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange block"
                    >
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          priority={idx < 4}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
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
                        <span className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-sm text-brand-peach text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-md z-10">
                          {item.categoryName}
                        </span>
                      )}

                      {/* Hover hint */}
                      <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/65 text-white backdrop-blur-sm opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center gap-1">
                        <span>🔍</span>
                        <span>Details</span>
                      </span>
                    </button>

                    {/* Content */}
                    <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-3">
                          <h3
                            onClick={() => openFoodDetail(item)}
                            className="font-serif text-base sm:text-lg font-bold text-stone-900 group-hover:text-brand-orange transition-colors cursor-pointer leading-snug line-clamp-1"
                          >
                            {item.name}
                          </h3>
                          <span className="text-sm font-semibold text-brand-brown whitespace-nowrap">
                            {formatCurrency(activeVar.priceAmount || item.priceAmount)}
                          </span>
                        </div>

                        {item.description && (
                          <p
                            onClick={() => openFoodDetail(item)}
                            className="text-xs text-stone-600 line-clamp-2 leading-relaxed cursor-pointer hover:text-stone-900 transition-colors"
                          >
                            {item.description}
                          </p>
                        )}
                      </div>

                      {/* Compact Variation Selector */}
                      {hasMultipleVariations && (
                        <div className="pt-2 border-t border-border-subtle flex flex-wrap gap-1.5" role="group" aria-label={`Options for ${item.name}`}>
                          {item.variations.map((v, vIdx) => {
                            const isVarSelected = vIdx === selectedVarIdx;
                            return (
                              <button
                                key={v.id}
                                type="button"
                                aria-pressed={isVarSelected}
                                onClick={() =>
                                  setSelectedVariations((prev) => ({
                                    ...prev,
                                    [item.id]: vIdx,
                                  }))
                                }
                                className={`px-2.5 py-0.5 rounded-md text-[10px] font-medium transition-all cursor-pointer ${
                                  isVarSelected
                                    ? "bg-brand-brown text-white shadow-xs"
                                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                                }`}
                              >
                                {v.name}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Card Footer with Traditional indicator & Add to Cart button */}
                      <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                          <span className="hidden xs:inline sm:inline">Traditional Recipe</span>
                        </div>

                        <button
                          type="button"
                          aria-label={`Add ${item.name} (${activeVar.name}) to order`}
                          onClick={() => handleAddToCart(item, selectedVarIdx)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-sm flex items-center gap-1.5 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                            isAdded
                              ? "bg-emerald-600 text-white"
                              : "bg-brand-orange text-white hover:bg-brand-orange-hover shadow-warm"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                              </svg>
                              <span>Add to Cart</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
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
