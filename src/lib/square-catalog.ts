/**
 * src/lib/square-catalog.ts
 *
 * Server-side data access layer for the Square catalog.
 * Wraps SquareService with Next.js caching and graceful error handling.
 * SECURITY: This file must NEVER be imported from client components.
 */

import { unstable_cache } from "next/cache";
import { getSquareConfig, isSquareConfigured, SquareService } from "@/services/square";
import type { CatalogState } from "@/types";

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
    // Rule: All meals contain spice level EXCEPT Ayamase and Ofada sauce
    const sanitizedItems = result.data.items.map((item) => {
      const isAyamaseOrOfada = Boolean(
        item && (
          /\b(ayamase|ofada)\b/i.test(item.name || "") ||
          /\b(ayamase|ofada)\b/i.test(item.description || "")
        )
      );
      if (isAyamaseOrOfada && item.modifierLists) {
        return {
          ...item,
          modifierLists: item.modifierLists.filter(
            (l) => !/spice|heat\s*level|pepper\s*level/i.test(l.name)
          ),
        };
      }
      return item;
    });

    return {
      status: "ok",
      data: {
        ...result.data,
        items: sanitizedItems,
      },
    };
  }

  return result;
}
