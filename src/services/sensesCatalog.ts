/**
 * 5 Senses Cuisine — Temporary Square Catalog Integration
 *
 * READ-ONLY catalog retrieval to display up to 10 meals on the Finesse Touch website.
 * This service operates under separate credentials and is strictly DISPLAY-ONLY.
 *
 * SAFETY RESTRICTION:
 * Items retrieved through this service MUST NEVER be added to the Finesse Touch
 * shopping cart, submitted to the Orders API, or processed through checkout.
 */

import { resolveCatalogItemImage } from "@/lib/meal-images";

export interface SensesSquareConfig {
  accessToken: string;
  locationId: string;
  environment: "sandbox" | "production";
}

export interface DisplayMealItem {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  categoryName?: string;
  priceAmount: number; // in integer cents
  formattedPrice: string;
  currency: string;
  isAvailable: boolean;
  isDisplayOnly: true; // Explicit compile-time & runtime display-only flag
}

export interface SensesCatalogResult {
  status: "ok" | "not_configured" | "empty" | "error";
  items: DisplayMealItem[];
  message?: string;
}

const SQUARE_API_BASE = "https://connect.squareup.com";
const SQUARE_SANDBOX_BASE = "https://connect.squareupsandbox.com";

export function getSensesSquareConfig(): SensesSquareConfig | null {
  const accessToken = process.env.SENSES_SQUARE_ACCESS_TOKEN;
  const locationId = process.env.SENSES_SQUARE_LOCATION_ID;
  const environment =
    process.env.SENSES_SQUARE_ENVIRONMENT === "production" ? "production" : "sandbox";

  if (!accessToken || !locationId) {
    return null;
  }

  return {
    accessToken,
    locationId,
    environment,
  };
}

export function isSensesSquareConfigured(): boolean {
  return getSensesSquareConfig() !== null;
}

/**
 * Retrieves up to 10 meals from the authorized 5 Senses Square Catalog.
 * Strictly read-only catalog search.
 */
export async function getSensesFeaturedMeals(
  limit: number = 10,
  configOverride?: SensesSquareConfig
): Promise<SensesCatalogResult> {
  const config = configOverride || getSensesSquareConfig();

  if (!config) {
    return {
      status: "not_configured",
      items: [],
      message: "5 Senses temporary catalog credentials are not configured in the environment.",
    };
  }

  try {
    const base = config.environment === "production" ? SQUARE_API_BASE : SQUARE_SANDBOX_BASE;
    const url = `${base}/v2/catalog/search`;

    // Strictly read-only search for ITEM objects
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.accessToken}`,
        "Content-Type": "application/json",
        "Square-Version": "2024-10-17",
      },
      body: JSON.stringify({
        object_types: ["ITEM"],
        include_related_objects: true,
        limit: Math.max(limit, 20),
      }),
      next: { revalidate: 3600 }, // Cached for 1 hour
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error(`[SensesCatalog] Error ${response.status} from Square Catalog API:`, errText);
      return {
        status: "error",
        items: [],
        message: `Square API returned status ${response.status}`,
      };
    }

    interface CatalogObject {
      type: string;
      id: string;
      present_at_all_locations?: boolean;
      present_at_location_ids?: string[];
      is_deleted?: boolean;
      item_data?: {
        name: string;
        description?: string;
        category_id?: string;
        image_ids?: string[];
        variations?: Array<{
          id: string;
          item_variation_data?: {
            name: string;
            price_money?: {
              amount: number;
              currency: string;
            };
            location_overrides?: Array<{
              location_id: string;
              sold_out?: boolean;
            }>;
          };
        }>;
      };
      category_data?: {
        name: string;
      };
      image_data?: {
        url: string;
      };
    }

    const data = (await response.json()) as {
      objects?: CatalogObject[];
      related_objects?: CatalogObject[];
    };

    const objects = data.objects || [];
    const related = data.related_objects || [];

    // Map categories and images from related_objects
    const categoryMap = new Map<string, string>();
    const imageMap = new Map<string, string>();

    for (const obj of [...objects, ...related]) {
      if (obj.type === "CATEGORY" && obj.category_data?.name) {
        categoryMap.set(obj.id, obj.category_data.name);
      }
      if (obj.type === "IMAGE" && obj.image_data?.url) {
        imageMap.set(obj.id, obj.image_data.url);
      }
    }

    const selectedMeals: DisplayMealItem[] = [];

    for (const obj of objects) {
      if (obj.type !== "ITEM" || !obj.item_data || obj.is_deleted) continue;

      // Location presence check
      if (
        obj.present_at_all_locations === false &&
        !obj.present_at_location_ids?.includes(config.locationId)
      ) {
        continue;
      }

      const itemData = obj.item_data;
      const variations = itemData.variations || [];
      if (variations.length === 0) continue;

      // Find first available variation
      const availableVariation = variations.find((v) => {
        const overrides = v.item_variation_data?.location_overrides || [];
        const locOverride = overrides.find((o) => o.location_id === config.locationId);
        return !locOverride?.sold_out;
      });

      if (!availableVariation || !availableVariation.item_variation_data) {
        continue;
      }

      const priceMoney = availableVariation.item_variation_data.price_money;
      const priceAmount = priceMoney?.amount ? Number(priceMoney.amount) : 0;
      const currency = priceMoney?.currency || "USD";
      const formattedPrice =
        priceAmount > 0
          ? `$${(priceAmount / 100).toFixed(2)}`
          : "Market Price";

      // Resolve image
      let rawImageUrl: string | undefined;
      if (itemData.image_ids && itemData.image_ids.length > 0) {
        rawImageUrl = imageMap.get(itemData.image_ids[0]);
      }
      const imageUrl = resolveCatalogItemImage(obj.id, rawImageUrl, itemData.name);

      const categoryName = itemData.category_id
        ? categoryMap.get(itemData.category_id)
        : undefined;

      selectedMeals.push({
        id: obj.id,
        name: itemData.name,
        description: itemData.description,
        imageUrl,
        categoryName,
        priceAmount,
        formattedPrice,
        currency,
        isAvailable: true,
        isDisplayOnly: true, // DISPLAY ONLY
      });

      if (selectedMeals.length >= limit) {
        break;
      }
    }

    if (selectedMeals.length === 0) {
      return { status: "empty", items: [] };
    }

    return {
      status: "ok",
      items: selectedMeals,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch 5 Senses catalog";
    console.error("[SensesCatalog] Network/Fetch error:", message);
    return {
      status: "error",
      items: [],
      message,
    };
  }
}
