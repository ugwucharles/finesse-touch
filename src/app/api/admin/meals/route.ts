import { NextRequest, NextResponse } from "next/server";
import { verifyAdminAuth } from "@/lib/admin-auth";
import { getMenuCatalog } from "@/lib/square-catalog";
import { CATERING_MENU_ITEMS } from "@/data/cateringMeals";
import { getMealImageOverrides } from "@/lib/meal-image-overrides";
import { CURATED_SQUARE_MEAL_IMAGES } from "@/lib/meal-images";

export const dynamic = "force-dynamic";

export interface AdminMealItem {
  id: string;
  name: string;
  description?: string;
  categoryName: string;
  source: "menu" | "catering";
  defaultImageUrl?: string;
  currentImageUrl?: string;
  hasOverride: boolean;
}

export async function GET(req: NextRequest) {
  if (!verifyAdminAuth(req)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const overrides = await getMealImageOverrides();
    const mealsMap = new Map<string, AdminMealItem>();

    // 1. Load Square / Menu Items
    try {
      const catalogState = await getMenuCatalog();
      if (catalogState.status === "ok") {
        for (const item of catalogState.data.items) {
          const isCat = item.id.startsWith("cat-");
          const defaultImg = item.imageUrl;
          const currentImg = overrides[item.id] || defaultImg;
          mealsMap.set(item.id, {
            id: item.id,
            name: item.name,
            description: item.description,
            categoryName: item.categoryName || (isCat ? "Catering" : "Takeout Menu"),
            source: isCat ? "catering" : "menu",
            defaultImageUrl: defaultImg,
            currentImageUrl: currentImg,
            hasOverride: Boolean(overrides[item.id]),
          });
        }
      }
    } catch (e) {
      console.warn("[admin/meals] Error loading dynamic menu catalog:", e);
    }

    // 2. Ensure all Catering items are present
    for (const catItem of CATERING_MENU_ITEMS) {
      if (!mealsMap.has(catItem.id)) {
        const defaultImg = catItem.imageUrl;
        const currentImg = overrides[catItem.id] || defaultImg;
        mealsMap.set(catItem.id, {
          id: catItem.id,
          name: catItem.name,
          description: catItem.description,
          categoryName: catItem.categoryName || "Catering",
          source: "catering",
          defaultImageUrl: defaultImg,
          currentImageUrl: currentImg,
          hasOverride: Boolean(overrides[catItem.id]),
        });
      }
    }

    // 3. Fallback for any curated Square meal IDs not yet in map
    for (const [id, imgPath] of Object.entries(CURATED_SQUARE_MEAL_IMAGES)) {
      if (!mealsMap.has(id)) {
        const currentImg = overrides[id] || imgPath;
        mealsMap.set(id, {
          id,
          name: `Menu Item (${id.slice(0, 8)})`,
          categoryName: "Takeout Menu",
          source: "menu",
          defaultImageUrl: imgPath,
          currentImageUrl: currentImg,
          hasOverride: Boolean(overrides[id]),
        });
      }
    }

    const allMeals = Array.from(mealsMap.values()).sort((a, b) => {
      // Sort by source (menu first, then catering), then by category, then name
      if (a.source !== b.source) return a.source === "menu" ? -1 : 1;
      if (a.categoryName !== b.categoryName) return a.categoryName.localeCompare(b.categoryName);
      return a.name.localeCompare(b.name);
    });

    return NextResponse.json({
      success: true,
      total: allMeals.length,
      meals: allMeals,
      overridesCount: Object.keys(overrides).length,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
