/**
 * TEMPORARY DEMO MEAL DATA
 *
 * IMPORTANT:
 * The items in this file represent placeholder / demonstration meals used
 * while Finesse Touch Catering finalizes its official, verified catalogue.
 *
 * - These are NOT official Finesse Touch offerings, prices, or recipes.
 * - This file isolates temporary demo data in a single, replaceable source.
 * - When production Square Catalog API credentials and live catalogue items
 *   are available, this fallback data is superseded automatically.
 */

import type { NormalizedMenuItem, NormalizedCategory } from "@/types";

/**
 * Featured signature plates displayed on the homepage horizontal carousel.
 * Temporary demo data — 6 signature plates.
 */
export const FALLBACK_SIGNATURE_MEALS: NormalizedMenuItem[] = [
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

/**
 * Temporary demo menu categories for menu page filtering.
 */
export const DEMO_CATEGORIES: NormalizedCategory[] = [
  { id: "cat-rice", name: "Rice Specialties", ordinal: 1 },
  { id: "cat-soups", name: "Native Soups", ordinal: 2 },
  { id: "cat-grilled", name: "Grilled Specials", ordinal: 3 },
  { id: "cat-sides", name: "Sides and Extras", ordinal: 4 },
  { id: "cat-drinks", name: "Drinks and Refreshments", ordinal: 5 },
];

/**
 * Full temporary demo menu catalogue items displayed on `/menu` and `/order-online`.
 */
export const DEMO_MENU_ITEMS: NormalizedMenuItem[] = [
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
    priceAmount: 2000,
    currency: "USD",
    categoryName: "Native Soups",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [
      { id: "var-peppersoup-reg", name: "Standard Bowl", priceAmount: 2000, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-eforiro",
    name: "Savor Efo Riro Rich Spinach Pot",
    description:
      "Steamed Lagos style spinach ragout cooked with smoked catfish, ground crayfish, locust beans (iru), and assorted meats.",
    priceAmount: 2200,
    currency: "USD",
    categoryName: "Native Soups",
    imageUrl: "/images/catering-banquet.jpg",
    isAvailable: true,
    variations: [
      { id: "var-efo-yam", name: "With Pounded Yam", priceAmount: 2200, currency: "USD" },
      { id: "var-efo-eba", name: "With Eba", priceAmount: 2200, currency: "USD" },
    ],
  },

  // 3. GRILLED SPECIALS & SUYA
  {
    id: "ft-menu-suya-skewer",
    name: "Authentic Beef Suya Platter",
    description:
      "Thinly sliced flank steak marinated in northern Nigerian Yaji dry rub, grilled over open flame, served with fresh red onions and tomatoes.",
    priceAmount: 1800,
    currency: "USD",
    categoryName: "Grilled Specials",
    imageUrl: "/images/grilled-protein.jpg",
    isAvailable: true,
    variations: [
      { id: "var-suya-half", name: "Standard Skewers", priceAmount: 1800, currency: "USD" },
      { id: "var-suya-full", name: "Sharer Platter", priceAmount: 2800, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-suya-chicken",
    name: "Flame Grilled Suya Chicken and Dodo",
    description:
      "Juicy bone in chicken quarters coated in roasted groundnut spice blend, served alongside golden sweet fried plantains.",
    priceAmount: 1750,
    currency: "USD",
    categoryName: "Grilled Specials",
    imageUrl: "/images/grilled-protein.jpg",
    isAvailable: true,
    variations: [
      { id: "var-suyachk-reg", name: "Quarter Chicken Combo", priceAmount: 1750, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-grilled-fish",
    name: "Whole Grilled Tilapia Fish",
    description:
      "Whole freshwater tilapia seasoned with Scotch bonnet paste, garlic, and ginger, charred to perfection with roasted plantains.",
    priceAmount: 2500,
    currency: "USD",
    categoryName: "Grilled Specials",
    imageUrl: "/images/catering-banquet.jpg",
    isAvailable: true,
    variations: [
      { id: "var-fish-reg", name: "Whole Fish Combo", priceAmount: 2500, currency: "USD" },
    ],
  },

  // 4. SIDES & EXTRAS
  {
    id: "ft-menu-dodo",
    name: "Golden Fried Sweet Plantains (Dodo)",
    description: "Ripe plantains diced and caramelized to golden perfection.",
    priceAmount: 600,
    currency: "USD",
    categoryName: "Sides and Extras",
    imageUrl: "/images/grilled-protein.jpg",
    isAvailable: true,
    variations: [{ id: "var-dodo-reg", name: "Regular Side", priceAmount: 600, currency: "USD" }],
  },
  {
    id: "ft-menu-meatpie",
    name: "Crispy Nigerian Meat Pies (2 Pcs)",
    description:
      "Flaky butter pastry stuffed with seasoned minced beef, potatoes, and sweet carrots.",
    priceAmount: 800,
    currency: "USD",
    categoryName: "Sides and Extras",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [{ id: "var-pie-pair", name: "2 Pastries", priceAmount: 800, currency: "USD" }],
  },
  {
    id: "ft-menu-moimoi",
    name: "Savory Steamed Moi Moi",
    description:
      "Protein rich pureed honey beans blended with red bell peppers, onions, and boiled eggs.",
    priceAmount: 700,
    currency: "USD",
    categoryName: "Sides and Extras",
    imageUrl: "/images/catering-banquet.jpg",
    isAvailable: true,
    variations: [{ id: "var-moimoi-reg", name: "1 Wrap", priceAmount: 700, currency: "USD" }],
  },

  // 5. DRINKS & REFRESHMENTS
  {
    id: "ft-menu-zobo",
    name: "Chilled Hibiscus Zobo Infusion",
    description:
      "Naturally brewed organic sorrel flowers infused with fresh ginger, pineapple rind, and cloves.",
    priceAmount: 550,
    currency: "USD",
    categoryName: "Drinks and Refreshments",
    imageUrl: "/images/hero-jollof.jpg",
    isAvailable: true,
    variations: [{ id: "var-zobo-btl", name: "16oz Bottle", priceAmount: 550, currency: "USD" }],
  },
];
