import { NextResponse } from "next/server";
import { getSquareConfig, isSquareConfigured } from "@/services/square";
import type { SquarePublicConfig } from "@/types";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isSquareConfigured()) {
    return NextResponse.json<SquarePublicConfig>({
      configured: false,
    });
  }

  const config = getSquareConfig();

  // Return strictly public client identifiers.
  // Access tokens and webhook keys are NEVER exposed.
  return NextResponse.json<SquarePublicConfig>({
    configured: true,
    applicationId: config.applicationId,
    locationId: config.locationId,
    environment: config.environment,
  });
}
