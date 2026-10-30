"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import type { NormalizedMenuItem } from "@/types";

export interface MenuPageViewProps {
  initialItems?: NormalizedMenuItem[];
  initialCategories?: Array<{ id: string; name: string }>;
}

const DEFAULT_MENU_ITEMS: NormalizedMenuItem[] = [
  // 1. RICE SPECIALTIES
  {
    id: "ft-menu-jollof",
    name: "Signature Party Jollof Rice",
    description:
      "Slow simmered in rich red pepper stew with aromatic bay leaves, thyme, and authentic nostalgic firewood smoke flavor.",
    priceAmount: 1600,
    currency: "USD",
    categoryName: "Rice Specialties",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [
      { id: "var-jollof-reg", name: "Regular", priceAmount: 1600, currency: "USD" },
      { id: "var-jollof-large", name: "Large Portion", priceAmount: 2200, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-fried-rice",
    name: "Special Fried Rice and Spiced Turkey",
    description:
      "Wok tossed seasoned long grain rice with sweet crisp vegetables, liver bits, and succulent golden peppered turkey.",
    priceAmount: 1900,
    currency: "USD",
    categoryName: "Rice Specialties",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [
      { id: "var-friedrice-reg", name: "Regular", priceAmount: 1900, currency: "USD" },
      { id: "var-friedrice-large", name: "Large Portion", priceAmount: 2400, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-ofada",
    name: "Native Ofada Rice and Ayamase",
    description:
      "Unpolished aromatic Ofada rice served with fiery bleached palm oil green pepper stew, assorted meats, and boiled egg.",
    priceAmount: 2200,
    currency: "USD",
    categoryName: "Rice Specialties",
    imageUrl: "/images/catering-banquet.jpg",
    isAvailable: true,
    variations: [
      { id: "var-ofada-reg", name: "Regular", priceAmount: 2200, currency: "USD" },
    ],
  },

  // 2. NATIVE SOUPS & SWALLOWS
  {
    id: "ft-menu-egusi",
    name: "Traditional Egusi Soup",
    description:
      "Ground melon seed reduction enriched with fresh leafy greens, stockfish, ground crayfish, and savory braised beef.",
    priceAmount: 2200,
    currency: "USD",
    categoryName: "Native Soups",
    imageUrl: "/images/catering-banquet.jpg",
    isAvailable: true,
    variations: [
      { id: "var-egusi-reg", name: "With Pounded Yam", priceAmount: 2200, currency: "USD" },
      { id: "var-egusi-fufu", name: "With Fufu", priceAmount: 2200, currency: "USD" },
      { id: "var-egusi-eba", name: "With Eba", priceAmount: 2200, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-ogbono",
    name: "Rich Ogbono and Okra Soup",
    description:
      "Velvety wild mango seed draw soup simmered with dried catfish, beef cuts, and vibrant seasonal garden vegetables.",
    priceAmount: 2100,
    currency: "USD",
    categoryName: "Native Soups",
    imageUrl: "/images/catering-banquet.jpg",
    isAvailable: true,
    variations: [
      { id: "var-ogbono-yam", name: "With Pounded Yam", priceAmount: 2100, currency: "USD" },
      { id: "var-ogbono-fufu", name: "With Fufu", priceAmount: 2100, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-peppersoup",
    name: "Aromatic Goat Meat Pepper Soup",
    description:
      "Comforting herbal broth infused with traditional West African spices, uda, calabash nutmeg, and tender slow simmered goat meat.",
    priceAmount: 1800,
    currency: "USD",
    categoryName: "Native Soups",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [
      { id: "var-peppersoup-reg", name: "Regular Bowl", priceAmount: 1800, currency: "USD" },
    ],
  },

  // 3. GRILLED SPECIALS & SMALL CHOPS
  {
    id: "ft-menu-suya-dodo",
    name: "Sweet Plantains and Suya Chicken",
    description:
      "Caramelized sweet fried plantains paired with flame grilled chicken cuts tossed in authentic northern Yaji spice blend.",
    priceAmount: 1750,
    currency: "USD",
    categoryName: "Grilled Specials",
    imageUrl: "/images/grilled-protein.jpg",
    isAvailable: true,
    variations: [
      { id: "var-suya-reg", name: "Regular Plate", priceAmount: 1750, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-beef-suya",
    name: "Flame Grilled Beef Suya Skewers",
    description:
      "Thinly sliced prime beef marinated in roasted peanut kuli kuli spice, smoked paprika, and served with sliced onions and tomatoes.",
    priceAmount: 1850,
    currency: "USD",
    categoryName: "Grilled Specials",
    imageUrl: "/images/grilled-protein.jpg",
    isAvailable: true,
    variations: [
      { id: "var-beefsuya-reg", name: "Regular Order", priceAmount: 1850, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-smallchops",
    name: "Finesse Small Chops Platter",
    description:
      "Traditional party sampler featuring golden puff puff, savory beef samosas, crispy spring rolls, and spicy peppered gizzard.",
    priceAmount: 1950,
    currency: "USD",
    categoryName: "Grilled Specials",
    imageUrl: "/images/catering-banquet.jpg",
    isAvailable: true,
    variations: [
      { id: "var-chops-reg", name: "Platter for Two", priceAmount: 1950, currency: "USD" },
    ],
  },

  // 4. CHEF SPECIALS & SEAFOOD
  {
    id: "ft-menu-goat-stew",
    name: "Native Goat Meat Stew Plate",
    description:
      "Slow braised tender bone in goat meat in deeply rich tomato, Scotch bonnet, and sweet bell pepper reduction, served with rice.",
    priceAmount: 2400,
    currency: "USD",
    categoryName: "Chef Specials",
    imageUrl: "/images/catering-banquet.jpg",
    isAvailable: true,
    variations: [
      { id: "var-goat-reg", name: "Regular Plate", priceAmount: 2400, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-tilapia",
    name: "Whole Grilled Tilapia and Roasted Yam",
    description:
      "Fresh whole tilapia scored and seasoned with spicy habanero herb marinade, charbroiled to flaky perfection with golden yam fries.",
    priceAmount: 2600,
    currency: "USD",
    categoryName: "Chef Specials",
    imageUrl: "/images/grilled-protein.jpg",
    isAvailable: true,
    variations: [
      { id: "var-tilapia-reg", name: "Whole Fish Plate", priceAmount: 2600, currency: "USD" },
    ],
  },

  // 5. SIDES & DRINKS
  {
    id: "ft-menu-moimoi",
    name: "Steamed Moi Moi",
    description:
      "Silky steamed black eyed pea pudding seasoned with sweet peppers, onions, flaked fish, and savory spices.",
    priceAmount: 700,
    currency: "USD",
    categoryName: "Sides and Drinks",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [
      { id: "var-moimoi-reg", name: "Single Wrap", priceAmount: 700, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-dodo-side",
    name: "Extra Sweet Fried Plantains (Dodo)",
    description:
      "Ripe plantains sliced and fried to golden caramelized perfection with sweet edges and fluffy centers.",
    priceAmount: 600,
    currency: "USD",
    categoryName: "Sides and Drinks",
    imageUrl: "/images/grilled-protein.jpg",
    isAvailable: true,
    variations: [
      { id: "var-dodo-reg", name: "Side Order", priceAmount: 600, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-zobo",
    name: "Chilled Hibiscus Zobo Drink",
    description:
      "Artisanal West African hibiscus drink brewed with fresh ginger root, cloves, pineapple rind, and citrus.",
    priceAmount: 500,
    currency: "USD",
    categoryName: "Sides and Drinks",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [
      { id: "var-zobo-bottle", name: "16 oz Bottle", priceAmount: 500, currency: "USD" },
    ],
  },
];

export function MenuPageView({ initialItems, initialCategories }: MenuPageViewProps) {
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [addedItemId, setAddedItemId] = useState<string | null>(null);

  // Combine provided items or fallback catalog
  const allItems = useMemo(() => {
    if (initialItems && initialItems.length > 0) {
      return initialItems;
    }
    return DEFAULT_MENU_ITEMS;
  }, [initialItems]);

  // Extract unique category names
  const categories = useMemo(() => {
    if (initialCategories && initialCategories.length > 0) {
      return ["All Dishes", ...initialCategories.map((c) => c.name)];
    }
    const catSet = new Set<string>();
    allItems.forEach((i) => {
      if (i.categoryName) catSet.add(i.categoryName);
    });
    return ["All Dishes", ...Array.from(catSet)];
  }, [initialCategories, allItems]);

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
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {categories.map((cat) => {
                const isActive =
                  selectedCategory.toLowerCase() === cat.toLowerCase() ||
                  (cat === "All Dishes" && selectedCategory === "all");
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat === "All Dishes" ? "all" : cat)}
                    className={`shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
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
            <div className="relative shrink-0 w-full sm:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes or soups..."
                className="w-full px-4 py-2 pl-9 rounded-full text-xs bg-white border border-stone-200 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange transition-all"
              />
              <svg
                className="w-4 h-4 text-stone-400 absolute left-3 top-2.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredItems.map((item, idx) => {
                const defaultVar = item.variations[0] || {
                  id: "default",
                  name: "Regular",
                  priceAmount: item.priceAmount,
                  currency: item.currency,
                };
                const isAdded = addedItemId === item.id;

                return (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/90 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Image Thumbnail */}
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-stone-100 mb-4">
                        {item.imageUrl ? (
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fill
                            priority={idx < 3}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-stone-50">
                            <span className="text-3xl">🍲</span>
                          </div>
                        )}
                        {item.categoryName && (
                          <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 text-white backdrop-blur-sm">
                            {item.categoryName}
                          </span>
                        )}
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-1.5">
                        <h3 className="font-serif font-bold text-stone-900 text-lg group-hover:text-brand-orange transition-colors leading-snug">
                          {item.name}
                        </h3>
                        {item.description && (
                          <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Price & Add to Cart Action */}
                    <div className="pt-5 mt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">
                          Price
                        </span>
                        <span className="font-serif font-black text-brand-orange text-lg sm:text-xl">
                          {formatCurrency(defaultVar.priceAmount || item.priceAmount)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(item, 0)}
                        className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-sm flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                          isAdded
                            ? "bg-emerald-600 text-white"
                            : "bg-brand-orange text-white hover:bg-brand-orange-hover shadow-warm"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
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
