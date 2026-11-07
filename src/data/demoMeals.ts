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

import type { NormalizedMenuItem, NormalizedCategory, NormalizedModifierList } from "@/types";

export const DEMO_SPICE_LEVEL_MODIFIER_LIST: NormalizedModifierList = {
  id: "FDMEC6J4YZYSMLXO7AZD2IZU",
  name: "Spice Level",
  selectionType: "SINGLE",
  minSelected: 1,
  maxSelected: 1,
  modifiers: [
    { id: "spice-none", name: "None", priceAmount: 0, currency: "USD", onByDefault: false },
    { id: "spice-mild", name: "Mild", priceAmount: 0, currency: "USD", onByDefault: true },
    { id: "spice-medium", name: "Medium", priceAmount: 0, currency: "USD", onByDefault: false },
    { id: "spice-spicy", name: "Spicy", priceAmount: 0, currency: "USD", onByDefault: false },
    { id: "spice-extra-spicy", name: "Extra Spicy", priceAmount: 0, currency: "USD", onByDefault: false },
  ],
};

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
    imageUrl: "/images/meals/party-jollof-rice.jpg",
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
    imageUrl: "/images/meals/egusi-soup.jpg",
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
    imageUrl: "/images/meals/goat-meat-peppersoup.jpg",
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
    imageUrl: "/images/meals/fried-plantain.jpg",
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
    imageUrl: "/images/meals/asun-goat-meat.jpg",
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
    imageUrl: "/images/meals/nigerian-fried-rice.jpg",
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
  { id: "cat-proteins", name: "Proteins", ordinal: 3 },
  { id: "cat-sides", name: "Sides and Extras", ordinal: 4 },
  { id: "cat-drinks", name: "Drinks", ordinal: 5 },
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
    imageUrl: "/images/meals/party-jollof-rice.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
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
    imageUrl: "/images/meals/nigerian-fried-rice.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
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
    imageUrl: "/images/meals/ofada-rice.jpg",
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
    imageUrl: "/images/meals/egusi-soup.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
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
    imageUrl: "/images/meals/ogbono-soup.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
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
    imageUrl: "/images/meals/goat-meat-peppersoup.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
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
    imageUrl: "/images/meals/efo-riro.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
    variations: [
      { id: "var-efo-yam", name: "With Pounded Yam", priceAmount: 2200, currency: "USD" },
      { id: "var-efo-eba", name: "With Eba", priceAmount: 2200, currency: "USD" },
    ],
  },

  // 3. PROTEINS (No Ponmo, Abacha, or Nkwobi)
  {
    id: "ft-menu-asun",
    name: "Asun (Smoked & Spicy Goat Meat)",
    description:
      "Flame-grilled smoked goat meat tossed in fiery habanero peppers, onions, and aromatic Nigerian spices.",
    priceAmount: 1999,
    currency: "USD",
    categoryName: "Proteins",
    imageUrl: "/images/meals/asun-goat-meat.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
    variations: [
      { id: "var-asun-reg", name: "Regular", priceAmount: 1999, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-peppered-snail",
    name: "Peppered Snail (3pcs)",
    description:
      "Tender jumbo African land snails sautéed in rich peppered onion and ata rodo sauce.",
    priceAmount: 3000,
    currency: "USD",
    categoryName: "Proteins",
    imageUrl: "/images/meals/peppered-snail.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
    variations: [
      { id: "var-snail-reg", name: "3 Pieces", priceAmount: 3000, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-peppered-turkey",
    name: "Peppered Turkey Flats",
    description:
      "Succulent smoked and golden-fried turkey flats simmered in spicy Nigerian pepper sauce.",
    priceAmount: 1200,
    currency: "USD",
    categoryName: "Proteins",
    imageUrl: "/images/meals/peppered-turkey.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
    variations: [
      { id: "var-turkey-reg", name: "Regular", priceAmount: 1200, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-peppered-beef",
    name: "Peppered Beef (Bite Sizes)",
    description:
      "Tender bite-sized beef cuts slow-braised and wok-tossed in fiery habanero pepper sauce and onions.",
    priceAmount: 1000,
    currency: "USD",
    categoryName: "Proteins",
    imageUrl: "/images/meals/peppered-beef.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
    variations: [
      { id: "var-beef-reg", name: "Regular", priceAmount: 1000, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-chicken-wings",
    name: "Chicken Wings (6pcs)",
    description:
      "Six crispy golden chicken wings tossed in our signature smoky Nigerian pepper glaze.",
    priceAmount: 999,
    currency: "USD",
    categoryName: "Proteins",
    imageUrl: "/images/meals/peppered-chicken.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
    variations: [
      { id: "var-wings-reg", name: "6 Pieces", priceAmount: 999, currency: "USD" },
    ],
  },
  {
    id: "ft-menu-grilled-fish",
    name: "Peppered Tilapia Fish (2pcs)",
    description:
      "Two seasoned tilapia fish fillets pan-seared and simmered in rich Nigerian pepper sauce.",
    priceAmount: 800,
    currency: "USD",
    categoryName: "Proteins",
    imageUrl: "/images/meals/peppered-tilapia.jpg",
    isAvailable: true,
    modifierLists: [DEMO_SPICE_LEVEL_MODIFIER_LIST],
    variations: [
      { id: "var-fish-reg", name: "2 Pieces", priceAmount: 800, currency: "USD" },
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
    imageUrl: "/images/meals/fried-plantain.jpg",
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
    imageUrl: "/images/meals/beef-samosa.jpg",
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
    imageUrl: "/images/meals/ekuru.jpg",
    isAvailable: true,
    variations: [{ id: "var-moimoi-reg", name: "1 Wrap", priceAmount: 700, currency: "USD" }],
  },

  // 5. DRINKS (No Zobo)
  {
    id: "ft-menu-chapman-orange",
    name: "Chapman (Orange)",
    description:
      "Refreshing Nigerian signature mocktail crafted with bright orange citrus, grenadine, aromatic bitters, and crisp cucumber.",
    priceAmount: 600,
    currency: "USD",
    categoryName: "Drinks",
    imageUrl: "/images/meals/chapman-drink.jpg",
    isAvailable: true,
    variations: [{ id: "var-chapman-orange", name: "Regular", priceAmount: 600, currency: "USD" }],
  },
  {
    id: "ft-menu-chapman-mango",
    name: "Chapman (Mango)",
    description:
      "Tropical mango twist on the classic Nigerian Chapman mocktail with sparkling citrus and aromatic bitters.",
    priceAmount: 600,
    currency: "USD",
    categoryName: "Drinks",
    imageUrl: "/images/meals/chapman-drink.jpg",
    isAvailable: true,
    variations: [{ id: "var-chapman-mango", name: "Regular", priceAmount: 600, currency: "USD" }],
  },
  {
    id: "ft-menu-coke",
    name: "Coca-Cola",
    description: "Ice-cold classic Coca-Cola (12 fl oz can).",
    priceAmount: 199,
    currency: "USD",
    categoryName: "Drinks",
    imageUrl: "/images/meals/coca-cola.jpg",
    isAvailable: true,
    variations: [{ id: "var-coke-can", name: "12oz Can", priceAmount: 199, currency: "USD" }],
  },
  {
    id: "ft-menu-sprite",
    name: "Sprite",
    description: "Crisp, refreshing lemon-lime Sprite soda (12 fl oz can).",
    priceAmount: 199,
    currency: "USD",
    categoryName: "Drinks",
    imageUrl: "/images/meals/sprite.jpg",
    isAvailable: true,
    variations: [{ id: "var-sprite-can", name: "12oz Can", priceAmount: 199, currency: "USD" }],
  },
  {
    id: "ft-menu-fanta",
    name: "Fanta",
    description: "Bright, bubbly Fanta Orange soda (12 fl oz can).",
    priceAmount: 199,
    currency: "USD",
    categoryName: "Drinks",
    imageUrl: "/images/meals/fanta.jpg",
    isAvailable: true,
    variations: [{ id: "var-fanta-can", name: "12oz Can", priceAmount: 199, currency: "USD" }],
  },
  {
    id: "ft-menu-water",
    name: "Bottled Water",
    description: "Chilled purified bottled drinking water (16.9 fl oz).",
    priceAmount: 100,
    currency: "USD",
    categoryName: "Drinks",
    imageUrl: "/images/meals/bottled-water.jpg",
    isAvailable: true,
    variations: [{ id: "var-water-btl", name: "16.9oz Bottle", priceAmount: 100, currency: "USD" }],
  },
];
