"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";
import { CATERING_SECTIONS, CATERING_MENU_ITEMS, CATERING_NOTES } from "@/data/cateringMeals";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BowlIcon, XIcon } from "@/components/ui/Icons";
import type { NormalizedMenuItem } from "@/types";

interface CateringMenuSpreadProps {
  onSelectInquiryDish?: (dishName: string) => void;
}

export function CateringMenuSpread({ onSelectInquiryDish }: CateringMenuSpreadProps) {
  const [selectedSection, setSelectedSection] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredItems = useMemo(() => {
    return CATERING_MENU_ITEMS.filter((item) => {
      const matchesSection =
        selectedSection === "all" ||
        item.categoryName?.toLowerCase() === selectedSection.toLowerCase();

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === "" ||
        item.name.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        (item.categoryName && item.categoryName.toLowerCase().includes(q));

      return matchesSection && matchesSearch;
    });
  }, [selectedSection, searchQuery]);

  return (
    <section id="catering-menu" className="my-12 sm:my-16 lg:my-20 scroll-mt-24">
      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <Badge variant="orange" size="sm" className="mb-2">
          Party Trays &bull; Half Pans &bull; Coolers
        </Badge>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 leading-tight">
          Catering Menu &amp; Tray Selections
        </h2>
        <p className="text-sm sm:text-base text-stone-600 mt-3 leading-relaxed">
          From full coolers of nostalgic firewood party jollof to authentic native soups and sizzled proteins, browse all our catering tray offerings and pricing below.
        </p>
      </div>

      {/* ALLERGEN & MARKET DISCLAIMER BANNER */}
      <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-3 text-stone-800">
        <div className="shrink-0 w-8 h-8 rounded-full bg-brand-orange/20 text-brand-orange flex items-center justify-center font-bold text-sm">
          ℹ
        </div>
        <div className="space-y-1 text-xs sm:text-sm">
          <p className="font-medium text-stone-900 leading-snug">
            <strong className="text-brand-brown">Important Notice:</strong> {CATERING_NOTES.allergyNotice}
          </p>
          <p className="text-stone-500 text-xs">
            ***{CATERING_NOTES.marketDisclaimer}
          </p>
        </div>
      </div>

      {/* FILTER TABS & SEARCH */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
        {/* Category Pills */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Filter catering dishes by section"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSection === "all"}
            onClick={() => setSelectedSection("all")}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              selectedSection === "all"
                ? "bg-brand-orange text-white shadow-warm scale-[1.02]"
                : "bg-white text-stone-700 border border-stone-200/90 hover:border-brand-orange hover:text-brand-orange"
            }`}
          >
            All Catering ({CATERING_MENU_ITEMS.length})
          </button>
          {CATERING_SECTIONS.map((sec) => {
            const count = CATERING_MENU_ITEMS.filter(
              (i) => i.categoryName?.toLowerCase() === sec.categoryLabel.toLowerCase()
            ).length;
            const isActive = selectedSection.toLowerCase() === sec.categoryLabel.toLowerCase();
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedSection(sec.categoryLabel)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-brand-orange text-white shadow-warm scale-[1.02]"
                    : "bg-white text-stone-700 border border-stone-200/90 hover:border-brand-orange hover:text-brand-orange"
                }`}
              >
                {sec.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative shrink-0 w-full sm:w-64" role="search">
          <input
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
              aria-label="Clear search"
              className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700"
            >
              <XIcon className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* CATERING ITEMS GRID */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-stone-200/80 p-8 max-w-lg mx-auto space-y-4">
          <div className="w-14 h-14 rounded-full bg-brand-peach/30 text-brand-orange mx-auto flex items-center justify-center">
            <BowlIcon className="w-7 h-7" />
          </div>
          <h3 className="font-serif text-lg font-bold text-stone-900">No Catering Items Found</h3>
          <p className="text-stone-500 text-xs sm:text-sm">
            We couldn&apos;t find any items matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setSelectedSection("all");
              setSearchQuery("");
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredItems.map((item) => (
            <CateringCard
              key={item.id}
              item={item}
              onInquire={() => onSelectInquiryDish?.(item.name)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function CateringCard({
  item,
  onInquire,
}: {
  item: NormalizedMenuItem;
  onInquire: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* 1:1 Square Image or Branded Placeholder */}
        <div className="relative aspect-square w-full bg-stone-100 overflow-hidden">
          {item.imageUrl && !imgError ? (
            <Image
              src={item.imageUrl}
              alt={item.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              onError={() => setImgError(true)}
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#FDFBF7] via-amber-50/40 to-orange-50/60 flex flex-col items-center justify-center p-6 text-center">
              <div className="relative w-32 h-20 mb-2">
                <Image
                  src="/images/logo.png"
                  alt={item.name}
                  fill
                  sizes="160px"
                  className="object-contain"
                />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-orange bg-white/80 px-2.5 py-1 rounded-full border border-brand-orange/20">
                {item.categoryName}
              </span>
            </div>
          )}
          <div className="absolute top-3 left-3">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-stone-900/80 text-white backdrop-blur-xs">
              {item.categoryName?.replace("Catering - ", "")}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 space-y-3">
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-900 leading-snug group-hover:text-brand-orange transition-colors">
              {item.name}
            </h3>
            {item.description && (
              <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 mt-1 leading-relaxed">
                {item.description}
              </p>
            )}
          </div>

          {/* Tray Options / Sizes Badges */}
          <div className="pt-2 border-t border-stone-100 space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
              Available Sizes &amp; Pricing
            </span>
            <div className="flex flex-wrap gap-1.5">
              {item.variations.map((v) => (
                <span
                  key={v.id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-stone-50 border border-stone-200/80 text-stone-800"
                >
                  <span className="text-stone-500 font-normal">{v.name}:</span>
                  <span className="text-brand-orange font-bold font-serif">
                    {formatCurrency(v.priceAmount)}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-4 sm:p-5 pt-0 flex items-center gap-2">
        <Button
          size="sm"
          variant="primary"
          fullWidth
          onClick={onInquire}
          className="text-xs cursor-pointer shadow-xs"
        >
          Inquire For Event &rarr;
        </Button>
        <Link href="/menu" className="w-auto">
          <Button
            size="sm"
            variant="outline"
            className="text-xs whitespace-nowrap"
            title="Order online"
          >
            Order
          </Button>
        </Link>
      </div>
    </div>
  );
}
