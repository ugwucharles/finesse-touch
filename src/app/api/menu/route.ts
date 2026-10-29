/**
 * src/app/api/menu/route.ts
 *
 * Public API endpoint — returns normalized catalog data.
 * SECURITY: Never includes Square access tokens or internal error details.
 */

import { NextResponse } from "next/server";
import { getMenuCatalog } from "@/lib/square-catalog";

export const revalidate = 3600; // ISR: regenerate at most once per hour

export async function GET() {
  const state = await getMenuCatalog();

  switch (state.status) {
    case "not_configured":
      return NextResponse.json(
        { error: "Menu integration is not yet configured." },
        { status: 503 }
      );

    case "error":
      return NextResponse.json(
        { error: state.message },
        { status: 502 }
      );

    case "empty":
      return NextResponse.json({ data: { categories: [], items: [], currency: "USD" } });

    case "ok":
      return NextResponse.json({ data: state.data });
  }
}
