import { list, put, del } from "@vercel/blob";

export interface MealOverrideStore {
  [mealId: string]: string; // mealId -> imageUrl
}

const OVERRIDES_BLOB_PATHNAME = "meal-image-overrides.json";

// In-memory cache for ultra-fast response times
let memoryCache: MealOverrideStore = {};
let lastFetchTime = 0;
const CACHE_TTL_MS = 5000; // 5 seconds in development/runtime

/**
 * Loads current meal image overrides from Vercel Blob.
 */
export async function getMealImageOverrides(): Promise<MealOverrideStore> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    return memoryCache;
  }

  const now = Date.now();
  if (Object.keys(memoryCache).length > 0 && now - lastFetchTime < CACHE_TTL_MS) {
    return memoryCache;
  }

  try {
    const { blobs } = await list({ prefix: OVERRIDES_BLOB_PATHNAME, token });
    const targetBlob = blobs.find((b) => b.pathname === OVERRIDES_BLOB_PATHNAME);
    if (targetBlob) {
      const res = await fetch(`${targetBlob.url}?t=${now}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        memoryCache = data || {};
        lastFetchTime = now;
        return memoryCache;
      }
    }
  } catch (err) {
    console.warn("[meal-image-overrides] Warning fetching overrides from blob:", err);
  }

  return memoryCache;
}

/**
 * Saves a single meal image override to Vercel Blob.
 */
export async function saveMealImageOverride(mealId: string, imageUrl: string): Promise<MealOverrideStore> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const current = await getMealImageOverrides();
  current[mealId] = imageUrl;

  if (token) {
    try {
      await put(OVERRIDES_BLOB_PATHNAME, JSON.stringify(current, null, 2), {
        access: "public",
        addRandomSuffix: false,
        allowOverwrite: true,
        token,
        contentType: "application/json",
      });
    } catch (err) {
      console.error("[meal-image-overrides] Error writing to blob:", err);
      throw err;
    }
  }

  memoryCache = current;
  lastFetchTime = Date.now();
  return memoryCache;
}

/**
 * Removes a meal image override (reverting back to standard catalog default).
 */
export async function removeMealImageOverride(mealId: string): Promise<MealOverrideStore> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const current = await getMealImageOverrides();
  delete current[mealId];

  if (token) {
    try {
      await put(OVERRIDES_BLOB_PATHNAME, JSON.stringify(current, null, 2), {
        access: "public",
        addRandomSuffix: false,
        allowOverwrite: true,
        token,
        contentType: "application/json",
      });
    } catch (err) {
      console.error("[meal-image-overrides] Error removing from blob:", err);
      throw err;
    }
  }

  memoryCache = current;
  lastFetchTime = Date.now();
  return memoryCache;
}
