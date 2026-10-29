/**
 * src/services/square.ts
 *
 * Server-side Square Catalog API service.
 * SECURITY: This module MUST only run on the server.
 * The access token is NEVER logged or exposed to the client.
 */

import type {
  SquareConfig,
  MenuCatalogData,
  NormalizedMenuItem,
  NormalizedCategory,
  NormalizedVariation,
} from "@/types";

// ---------------------------------------------------------------------------
// Config loader
// ---------------------------------------------------------------------------

/**
 * Loads and validates Square credentials from server environment variables.
 * Throws if any required variable is missing or if called client-side.
 */
export function getSquareConfig(): SquareConfig {
  if (typeof window !== "undefined") {
    throw new Error("Square service credentials can only be accessed server-side.");
  }

  const applicationId = process.env.SQUARE_APPLICATION_ID;
  const accessToken = process.env.SQUARE_ACCESS_TOKEN;
  const locationId = process.env.SQUARE_LOCATION_ID;
  const environment =
    process.env.SQUARE_ENVIRONMENT === "production" ? "production" : "sandbox";

  if (!applicationId || !accessToken || !locationId) {
    throw new Error(
      "Square configuration is incomplete. Ensure SQUARE_APPLICATION_ID, " +
        "SQUARE_ACCESS_TOKEN, and SQUARE_LOCATION_ID are set in environment variables."
    );
  }

  return { applicationId, accessToken, locationId, environment };
}

/**
 * Returns true when all required Square env vars are present.
 * Does NOT throw — used for graceful not-configured state.
 */
export function isSquareConfigured(): boolean {
  return Boolean(
    process.env.SQUARE_APPLICATION_ID &&
      process.env.SQUARE_ACCESS_TOKEN &&
      process.env.SQUARE_LOCATION_ID
  );
}

// ---------------------------------------------------------------------------
// Internal Square API types (subset we actually use)
// ---------------------------------------------------------------------------

interface SquareMoney {
  amount?: bigint | number | string | null;
  currency?: string | null;
}

interface SquareItemVariationData {
  name?: string | null;
  price_money?: SquareMoney | null;
  location_overrides?: Array<{
    location_id?: string | null;
    sold_out?: boolean | null;
  }> | null;
}

interface SquareItemVariation {
  id?: string | null;
  type?: string | null;
  item_variation_data?: SquareItemVariationData | null;
}

interface SquareItemData {
  name?: string | null;
  description?: string | null;
  category_id?: string | null;
  image_ids?: string[] | null;
  variations?: SquareItemVariation[] | null;
}

interface SquareCategoryData {
  name?: string | null;
  ordinal?: number | null;
}

interface SquareImageData {
  url?: string | null;
}

interface SquareCatalogObject {
  id?: string | null;
  type?: string | null;
  item_data?: SquareItemData | null;
  category_data?: SquareCategoryData | null;
  image_data?: SquareImageData | null;
}

interface SquareSearchResponse {
  objects?: SquareCatalogObject[] | null;
  related_objects?: SquareCatalogObject[] | null;
  cursor?: string | null;
}

// ---------------------------------------------------------------------------
// Normalization helpers
// ---------------------------------------------------------------------------

/** Safely converts a Square Money amount (bigint | number | string) to cents (number). */
function toAmountCents(amount: bigint | number | string | null | undefined): number {
  if (amount == null) return 0;
  if (typeof amount === "bigint") return Number(amount);
  if (typeof amount === "number") return amount;
  const parsed = parseInt(amount, 10);
  return isNaN(parsed) ? 0 : parsed;
}

function normalizeVariations(
  variations: SquareItemVariation[] | null | undefined,
  locationId: string
): NormalizedVariation[] {
  if (!variations) return [];

  return variations
    .filter((v) => {
      if (!v?.item_variation_data) return false;
      // Exclude variations that are sold out at this location
      const overrides = v.item_variation_data.location_overrides;
      if (overrides) {
        const locationOverride = overrides.find((o) => o.location_id === locationId);
        if (locationOverride?.sold_out === true) return false;
      }
      return true;
    })
    .map((v) => ({
      id: v.id ?? "",
      name: v.item_variation_data?.name ?? "Regular",
      priceAmount: toAmountCents(v.item_variation_data?.price_money?.amount),
      currency: v.item_variation_data?.price_money?.currency ?? "USD",
    }));
}

function normalizeCatalogObjects(
  objects: SquareCatalogObject[],
  relatedObjects: SquareCatalogObject[],
  locationId: string
): { items: NormalizedMenuItem[]; categories: NormalizedCategory[] } {
  // Build lookup maps from related objects
  const imageMap = new Map<string, string>();
  const categoryMap = new Map<string, NormalizedCategory>();

  for (const obj of relatedObjects) {
    if (!obj.id) continue;
    if (obj.type === "IMAGE" && obj.image_data?.url) {
      imageMap.set(obj.id, obj.image_data.url);
    }
    if (obj.type === "CATEGORY" && obj.category_data?.name) {
      categoryMap.set(obj.id, {
        id: obj.id,
        name: obj.category_data.name,
        ordinal: obj.category_data.ordinal ?? 0,
      });
    }
  }

  // Also process primary objects for categories
  for (const obj of objects) {
    if (!obj.id) continue;
    if (obj.type === "CATEGORY" && obj.category_data?.name) {
      categoryMap.set(obj.id, {
        id: obj.id,
        name: obj.category_data.name,
        ordinal: obj.category_data.ordinal ?? 0,
      });
    }
    if (obj.type === "IMAGE" && obj.image_data?.url) {
      imageMap.set(obj.id, obj.image_data.url);
    }
  }

  const items: NormalizedMenuItem[] = [];

  for (const obj of objects) {
    if (obj.type !== "ITEM" || !obj.id || !obj.item_data) continue;

    const data = obj.item_data;
    const variations = normalizeVariations(data.variations, locationId);

    // Skip items with no valid variations (all sold out at this location)
    if (data.variations && data.variations.length > 0 && variations.length === 0) {
      continue;
    }

    const primaryVariation = variations[0];
    const imageId = data.image_ids?.[0];
    const resolvedImageUrl = imageId ? imageMap.get(imageId) : undefined;
    const category = data.category_id ? categoryMap.get(data.category_id) : undefined;

    items.push({
      id: obj.id,
      name: data.name ?? "Unnamed Item",
      description: data.description ?? undefined,
      categoryId: data.category_id ?? undefined,
      categoryName: category?.name,
      imageUrl: resolvedImageUrl,
      priceAmount: primaryVariation?.priceAmount ?? 0,
      currency: primaryVariation?.currency ?? "USD",
      variations,
      isAvailable: true,
    });
  }

  const categories = Array.from(categoryMap.values()).sort(
    (a, b) => a.ordinal - b.ordinal
  );

  return { items, categories };
}

// ---------------------------------------------------------------------------
// Square REST API fetcher (no SDK — avoids BigInt serialization issues)
// ---------------------------------------------------------------------------

const SQUARE_API_BASE = "https://connect.squareup.com";
const SQUARE_SANDBOX_BASE = "https://connect.squareupsandbox.com";

async function squareFetch(
  path: string,
  body: Record<string, unknown>,
  config: SquareConfig
): Promise<SquareSearchResponse> {
  const base = config.environment === "production" ? SQUARE_API_BASE : SQUARE_SANDBOX_BASE;
  const url = `${base}/v2${path}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.accessToken}`,
      "Content-Type": "application/json",
      "Square-Version": "2024-10-17",
    },
    body: JSON.stringify(body),
    // Next.js 15: explicitly opt in to caching at the service layer;
    // the cache wrapper in square-catalog.ts handles revalidation.
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text();
    // Log status but never log the token
    console.error(`[Square] API error ${response.status}: ${errorText}`);
    throw new Error(`Square API returned ${response.status}`);
  }

  return response.json() as Promise<SquareSearchResponse>;
}

// ---------------------------------------------------------------------------
// Public service
// ---------------------------------------------------------------------------

export const SquareService = {
  /**
   * Fetches all ITEM and CATEGORY catalog objects from Square, resolving
   * images via related_objects. Handles cursor-based pagination automatically.
   * Returns normalized, serialization-safe data (no bigint).
   */
  async getCatalog(config: SquareConfig): Promise<MenuCatalogData> {
    const allObjects: SquareCatalogObject[] = [];
    const allRelated: SquareCatalogObject[] = [];
    let cursor: string | undefined;

    do {
      const body: Record<string, unknown> = {
        object_types: ["ITEM", "CATEGORY", "IMAGE"],
        include_related_objects: true,
        include_deleted_objects: false,
      };
      if (cursor) body.cursor = cursor;

      const response = await squareFetch("/catalog/search-catalog-objects", body, config);

      if (response.objects) allObjects.push(...response.objects);
      if (response.related_objects) allRelated.push(...response.related_objects);

      cursor = response.cursor ?? undefined;
    } while (cursor);

    const { items, categories } = normalizeCatalogObjects(
      allObjects,
      allRelated,
      config.locationId
    );

    return {
      categories,
      items,
      currency: "USD",
      fetchedAt: new Date().toISOString(),
    };
  },

  /**
   * Creates an order in Square Orders API.
   * Implementation deferred to Phase 5.
   */
  async createOrder(): Promise<never> {
    throw new Error("SquareService.createOrder is not implemented. Scheduled for Phase 5.");
  },
};
