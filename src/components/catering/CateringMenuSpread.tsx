"use client";

import React, { useState, useMemo } from "react";
import { QuickMenuCard } from "@/components/home/QuickMenuCard";
import { CATERING_SECTIONS, CATERING_MENU_ITEMS, CATERING_NOTES } from "@/data/cateringMeals";
import { BowlIcon, XIcon } from "@/components/ui/Icons";

export function CateringMenuSpread() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = useMemo(() => {
    return ["All Catering", ...CATERING_SECTIONS.map((s) => s.categoryLabel)];
  }, []);

  const filteredItems = useMemo(() => {
    return CATERING_MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" ||
        selectedCategory === "All Catering" ||
        (item.categoryName && item.categoryName.toLowerCase() === selectedCategory.toLowerCase());

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === "" ||
        item.name.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        (item.categoryName && item.categoryName.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const isShowingAll =
    (selectedCategory === "all" || selectedCategory === "All Catering") &&
    searchQuery.trim() === "";

  return (
    <section id="catering-menu" className="my-8 sm:my-12 scroll-mt-24">
      {/* 1. STICKY CATEGORY FILTER BAR (Sticky to top on scroll just like Menu page) */}
      <div className="sticky top-[68px] sm:top-[72px] z-40 bg-[#FDFBF7] pt-2.5 pb-3 border-b border-stone-200/80 shadow-xs mb-6 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {/* Horizontal Category Pill Tabs */}
          <div
            className="flex items-center gap-2 overflow-x-auto px-1.5 py-1 -mx-1.5 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Filter dishes by category"
          >
            {categories.map((cat) => {
              const isActive =
                selectedCategory.toLowerCase() === cat.toLowerCase() ||
                (cat === "All Catering" && selectedCategory === "all");
              const label = cat.replace("Catering - ", "");
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat === "All Catering" ? "all" : cat)}
                  className={`shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                    isActive
                      ? "bg-brand-orange text-white shadow-warm scale-[1.02]"
                      : "bg-white text-stone-700 border border-stone-200/90 hover:border-brand-orange hover:text-brand-orange"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Live Search Input */}
          <div className="relative shrink-0 w-full sm:w-64" role="search">
            <label htmlFor="catering-search" className="sr-only">
              Search catering dishes
            </label>
            <input
              id="catering-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search catering dishes..."
              aria-label="Search catering dishes"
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
      </div>

      {/* Dietary / Soup Notice */}
      <div className="mb-8 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs text-stone-800 space-y-1">
        <p>
          <strong className="text-stone-900">Notice:</strong> {CATERING_NOTES.allergyNotice}
        </p>
        <p className="text-[11px] text-stone-500">
          ***{CATERING_NOTES.marketDisclaimer}
        </p>
      </div>

      {/* 2. MENU ITEMS GRID (Exactly like MenuPageView) */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-stone-200/80 p-8 max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-brand-peach/30 text-brand-orange mx-auto flex items-center justify-center">
            <BowlIcon className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-xl font-bold text-stone-900">No Dishes Found</h3>
          <p className="text-stone-500 text-sm leading-relaxed">
            We couldn&apos;t find any catering items matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="px-6 py-2.5 rounded-full bg-brand-orange text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-orange-hover shadow-sm transition-all"
          >
            View All Catering Dishes
          </button>
        </div>
      ) : isShowingAll ? (
        <div className="space-y-12">
          {CATERING_SECTIONS.map((sec) => {
            const groupItems = filteredItems.filter(
              (item) => item.categoryName?.toLowerCase() === sec.categoryLabel.toLowerCase()
            );
            if (groupItems.length === 0) return null;
            return (
              <div key={sec.id}>
                <div className="flex items-center gap-4 mb-5">
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
                    {sec.categoryLabel}
                  </h2>
                  <div className="flex-1 h-px bg-stone-200/90" />
                </div>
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
                {selectedCategory === "all" || selectedCategory === "All Catering"
                  ? "All Catering Dishes"
                  : selectedCategory}
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                Showing {filteredItems.length} delicious {filteredItems.length === 1 ? "dish" : "dishes"}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredItems.map((item, idx) => (
              <QuickMenuCard key={item.id} item={item} priority={idx < 3} fullWidth />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
