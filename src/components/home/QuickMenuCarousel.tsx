"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { QuickMenuCard } from "./QuickMenuCard";
import type { NormalizedMenuItem } from "@/types";

interface QuickMenuCarouselProps {
  items: NormalizedMenuItem[];
}

export function QuickMenuCarousel({ items }: QuickMenuCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll, { passive: true });
      window.addEventListener("resize", checkScroll);
      return () => {
        el.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      };
    }
  }, [items]);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = direction === "left" ? -360 : 360;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header matching 5 Senses Cuisine */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
            Featured Menu
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 leading-tight">
            Signature Favorites.
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Handcrafted Nigerian meals ready for pickup or delivery updated from our live menu.
          </p>
        </div>

        {/* Right Actions: View Full Menu link + Left/Right scroll controls */}
        <div className="flex items-center gap-4 sm:gap-6 self-start md:self-end shrink-0">
          <Link
            href={siteConfig.links.orderOnline}
            className="group inline-flex items-center gap-2 border-b-2 border-brand-orange pb-1 text-xs sm:text-sm font-black uppercase tracking-[0.16em] text-brand-orange hover:gap-3 transition-all duration-200"
          >
            <span>View Full Menu</span>
            <svg
              className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>

          {/* Carousel Arrows (rounded-full pills) */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                canScrollLeft
                  ? "border-stone-300 text-stone-800 hover:border-brand-orange hover:bg-brand-orange hover:text-white cursor-pointer shadow-xs active:scale-95"
                  : "border-stone-200 text-stone-300 cursor-not-allowed"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Scroll right"
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                canScrollRight
                  ? "border-stone-300 text-stone-800 hover:border-brand-orange hover:bg-brand-orange hover:text-white cursor-pointer shadow-xs active:scale-95"
                  : "border-stone-200 text-stone-300 cursor-not-allowed"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scrolling Meals Track */}
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 pt-1 scroll-smooth snap-x snap-mandatory overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, idx) => (
            <QuickMenuCard key={item.id} item={item} priority={idx < 3} />
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="flex sm:hidden items-center justify-between text-[11px] text-stone-600 pt-2 px-1">
          <span>Swipe horizontally to view more dishes</span>
          <span className="animate-pulse">→</span>
        </div>
      </div>
    </div>
  );
}
