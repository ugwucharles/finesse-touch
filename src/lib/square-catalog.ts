/**
 * src/lib/square-catalog.ts
 *
 * Server-side data access layer for the Square catalog.
 * Wraps SquareService with Next.js caching and graceful error handling.
 * SECURITY: This file must NEVER be imported from client components.
 */

import { unstable_cache } from "next/cache";
import { getSquareConfig, isSquareConfigured, SquareService } from "@/services/square";
import { CATERING_MENU_ITEMS, CATERING_SECTIONS } from "@/data/cateringMeals";
import { getMealImageOverrides } from "@/lib/meal-image-overrides";
import type { CatalogState, NormalizedMenuItem, NormalizedCategory } from "@/types";

function classifyCateringSubcategory(name: string, currentCategory?: string): string {
  const n = name.toLowerCase();
  if (n.includes("peppersoup") || n.includes("pepper soup")) {
    return "Catering - Pepper Soups";
  }
  if (
    n.includes("egusi") ||
    n.includes("efo") ||
    n.includes("okro") ||
    n.includes("bitterleaf") ||
    n.includes("ogbono") ||
    n.includes("edikaikong") ||
    n.includes("banga") ||
    n.includes("ewedu") ||
    n.includes("gbegiri") ||
    n.includes("nsala") ||
    n.includes("black soup")
  ) {
    return "Catering - Soups";
  }
  if (
    n.includes("ayamase") ||
    n.includes("ofada") ||
    n.includes("mackerel sauce") ||
    n.includes("fish sauce") ||
    n.includes("stew") ||
    n.includes("sauce")
  ) {
    return "Catering - Stews & Sauces";
  }
  if (
    n.includes("chicken") ||
    n.includes("croaker") ||
    n.includes("tilapia") ||
    n.includes("turkey") ||
    n.includes("goat meat") ||
    n.includes("ponmo") ||
    n.includes("gizzard") ||
    n.includes("whiting")
  ) {
    return "Catering - Proteins";
  }
  if (
    n.includes("puff") ||
    n.includes("asun") ||
    n.includes("suya") ||
    n.includes("kebab") ||
    n.includes("wings") ||
    n.includes("samosa") ||
    n.includes("springroll") ||
    n.includes("dumpling") ||
    n.includes("gizdodo") ||
    n.includes("chaffing") ||
    n.includes("platter") ||
    n.includes("nkwobi") ||
    n.includes("abacha")
  ) {
    return "Catering - Small Chops & Platters";
  }
  return "Catering - Meals & Rice";
}

function normalizeKey(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// ---------------------------------------------------------------------------
// Cached fetch — revalidates every hour
// ---------------------------------------------------------------------------

const fetchCatalogCached = unstable_cache(
  async (): Promise<CatalogState> => {
    try {
      const config = getSquareConfig();
      const data = await SquareService.getCatalog(config);

      if (data.items.length === 0 && data.categories.length === 0) {
        return { status: "empty" };
      }

      return { status: "ok", data };
    } catch (err: unknown) {
      // Log internally but never expose raw error messages to the client
      const message = err instanceof Error ? err.message : "Unknown error";
      console.error("[square-catalog] Fetch failed:", message);
      return {
        status: "error",
        message: "We were unable to load the menu at this time. Please try again later.",
      };
    }
  },
  ["square-menu-v10"],
  {
    revalidate: 3600, // 1 hour
    tags: ["square-menu-v10"],
  }
);

// ---------------------------------------------------------------------------
// Public accessor
// ---------------------------------------------------------------------------

/**
 * Returns the current menu catalog state. Never throws.
 * Use the `status` discriminant to branch rendering.
 *
 * - In development: returns `not_configured` when credentials are absent (shows dev guide).
 * - In production: returns `empty` when credentials are absent (shows customer-facing CTA).
 *   This prevents internal Square setup instructions from leaking to visitors.
 */
export async function getMenuCatalog(): Promise<CatalogState> {
  if (!isSquareConfigured()) {
    // In production, treat missing credentials as an empty menu, not a dev error.
    if (process.env.NODE_ENV === "production") {
      return { status: "empty" };
    }
    return { status: "not_configured" };
  }

  const result = await fetchCatalogCached();
  if (result.status === "ok") {
    // 1. Process items from Square, refining catering category labels
    const sanitizedItems: NormalizedMenuItem[] = result.data.items.map((item) => {
      const isCatering = Boolean(
        item.categoryName?.toLowerCase().includes("catering")
      );
      const isAyamaseOrOfada = Boolean(
        item && (
          /\b(ayamase|ofada)\b/i.test(item.name || "") ||
          /\b(ayamase|ofada)\b/i.test(item.description || "")
        )
      );

      const categoryName = isCatering
        ? classifyCateringSubcategory(item.name, item.categoryName)
        : item.categoryName;

      let modifierLists = item.modifierLists;
      if (isAyamaseOrOfada && modifierLists) {
        modifierLists = modifierLists.filter(
          (l) => !/spice|heat\s*level|pepper\s*level/i.test(l.name)
        );
      }

      return {
        ...item,
        categoryName,
        modifierLists,
      };
    });

    // 2. Index existing items to avoid duplicates
    const existingKeys = new Set(sanitizedItems.map((i) => normalizeKey(i.name)));

    // 3. Append catering items that are not yet in Square catalog
    const mergedItems: NormalizedMenuItem[] = [...sanitizedItems];
    for (const catItem of CATERING_MENU_ITEMS) {
      const key = normalizeKey(catItem.name);
      const alreadyPresent = Array.from(existingKeys).some((exKey) => {
        // Match key similarity
        if (exKey === key) return true;
        if (key.length > 5 && (exKey.includes(key) || key.includes(exKey))) return true;
        return false;
      });
      if (!alreadyPresent) {
        mergedItems.push(catItem);
        existingKeys.add(key);
      }
    }

    // 4. Refine categories: remove generic catering categories and add structured ones
    const filteredCategories = result.data.categories.filter(
      (c) => !c.name.toLowerCase().includes("catering")
    );
    const cateringCategories: NormalizedCategory[] = CATERING_SECTIONS.map((sec, idx) => ({
      id: sec.id,
      name: sec.categoryLabel,
      ordinal: 60 + idx,
    }));

    // 5. Apply any active live image overrides
    const overrides = await getMealImageOverrides();
    const finalItems = mergedItems.map((item) => {
      if (overrides[item.id]) {
        return { ...item, imageUrl: overrides[item.id] };
      }
      return item;
    });

    return {
      status: "ok",
      data: {
        ...result.data,
        categories: [...filteredCategories, ...cateringCategories],
        items: finalItems,
      },
    };
  }

  return result;
}
