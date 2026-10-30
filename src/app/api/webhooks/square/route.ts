import { NextRequest, NextResponse } from "next/server";
import { verifySquareWebhookSignature, isDuplicateWebhookEvent } from "@/services/square";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const signatureKey = process.env.SQUARE_WEBHOOK_SIGNATURE_KEY;
    if (!signatureKey) {
      console.warn("[Square Webhook] SQUARE_WEBHOOK_SIGNATURE_KEY is not configured.");
      return NextResponse.json({ message: "Webhook key not configured" }, { status: 503 });
    }

    const signatureHeader =
      req.headers.get("x-square-hmacsha256-signature") ||
      req.headers.get("x-square-signature") ||
      "";

    const notificationUrl = req.url;
    const rawBody = await req.text();

    const isValid = verifySquareWebhookSignature({
      rawBody,
      signatureHeader,
      signatureKey,
      notificationUrl,
    });

    if (!isValid) {
      console.error("[Square Webhook] Signature verification failed.");
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 403 });
    }

    let event: { event_id?: string; type?: string; data?: unknown };
    try {
      event = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    // Duplicate webhook event protection
    if (isDuplicateWebhookEvent(event.event_id)) {
      return NextResponse.json({ success: true, duplicate: true });
    }

    console.log(`[Square Webhook] Received verified event: ${event.type}`);

    // If event is payment.updated, order details are available in event.data.object
    if (event.type === "payment.updated" || event.type === "order.updated") {
      // Square has recorded the payment. The order is authoritative in Square.
      // POS stations receive the order update directly from Square.
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error handling webhook";
    console.error("[Square Webhook] Handler error:", message);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
