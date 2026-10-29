import { NextRequest, NextResponse } from "next/server";
import { getSquareConfig, isSquareConfigured, SquareService } from "@/services/square";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const orderId = searchParams.get("orderId");

    if (!orderId) {
      return NextResponse.json(
        { error: "Missing required orderId parameter." },
        { status: 400 }
      );
    }

    if (!isSquareConfigured()) {
      return NextResponse.json(
        { error: "Square integration is not configured." },
        { status: 503 }
      );
    }

    const config = getSquareConfig();
    const verifiedOrder = await SquareService.verifyOrderPayment(orderId, config);

    return NextResponse.json({
      verified: verifiedOrder.paymentStatus === "COMPLETED",
      order: verifiedOrder,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error verifying order payment.";
    console.error("[api/checkout/verify] Error:", message);
    return NextResponse.json(
      { error: "Unable to verify order payment with Square. Please check your payment receipt." },
      { status: 500 }
    );
  }
}
