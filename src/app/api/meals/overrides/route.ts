import { NextResponse } from "next/server";
import { getMealImageOverrides } from "@/lib/meal-image-overrides";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const overrides = await getMealImageOverrides();
    return NextResponse.json(
      { success: true, overrides },
      {
        headers: {
          "Cache-Control": "public, s-maxage=10, stale-while-revalidate=59",
        },
      }
    );
  } catch (error) {
    console.error("[api/meals/overrides] Error:", error);
    return NextResponse.json({ success: false, overrides: {} }, { status: 500 });
  }
}
