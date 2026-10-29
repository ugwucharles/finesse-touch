import { NextRequest, NextResponse } from "next/server";
import {
  getSquareConfig,
  isSquareConfigured,
  SquareService,
  mapSquarePaymentError,
} from "@/services/square";
import type { CheckoutClientPayload } from "@/types";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    if (!isSquareConfigured()) {
      return NextResponse.json(
        {
          error:
            "Online ordering payment integration is currently being configured. Please call us directly to place your order.",
        },
        { status: 503 }
      );
    }

    const body = (await req.json()) as CheckoutClientPayload;

    if (!body || !body.items || body.items.length === 0) {
      return NextResponse.json(
        { error: "Your cart is empty. Please select menu items to order." },
        { status: 400 }
      );
    }

    if (!body.customer || !body.customer.fullName || !body.customer.email || !body.customer.phone) {
      return NextResponse.json(
        { error: "Please provide your full name, email address, and phone number for pickup." },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.customer.email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const config = getSquareConfig();

    // Revalidate all products and prices server-side using Square Catalog
    const validatedCart = await SquareService.validateAndPriceCart(body.items, config);

    const idempotencyKey = body.idempotencyKey || `ft_chk_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    // PHASE 6: In-page Square Web Payments SDK direct token processing
    if (body.sourceId) {
      const referenceId = `FT-${Date.now().toString(36).toUpperCase()}`;

      // 1. Create Square Order
      const orderRes = await SquareService.createOrder(
        {
          cart: validatedCart,
          customer: body.customer,
          idempotencyKey: `ord_${idempotencyKey}`,
          referenceId,
        },
        config
      );

      const order = orderRes.order;
      if (!order || !order.id) {
        throw new Error("Unable to create order in Square.");
      }

      // 2. Charge payment token via Square Payments API
      const paymentRes = await SquareService.createPayment(
        {
          sourceId: body.sourceId,
          orderId: order.id,
          amount: validatedCart.totalAmount,
          currency: "USD",
          customer: body.customer,
          idempotencyKey: `pay_${idempotencyKey}`,
          referenceId,
        },
        config
      );

      const payment = paymentRes.payment;
      if (!payment) {
        throw new Error("Square did not return payment confirmation.");
      }

      if (payment.status === "FAILED") {
        return NextResponse.json(
          {
            error: "Payment was declined by your bank or card issuer. Please use another card.",
            orderId: order.id,
            status: "FAILED",
          },
          { status: 402 }
        );
      }

      return NextResponse.json({
        success: true,
        orderId: order.id,
        paymentId: payment.id,
        referenceId,
        status: payment.status,
      });
    }

    // PHASE 5 Fallback: Square-hosted Payment Link
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "localhost:3000";
    const protocol = req.headers.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
    const origin = `${protocol}://${host}`;
    const redirectUrl = `${origin}/checkout/success`;

    const result = await SquareService.createPaymentLink(
      {
        cart: validatedCart,
        customer: body.customer,
        idempotencyKey,
        redirectUrl,
      },
      config
    );

    return NextResponse.json({
      checkoutUrl: result.checkoutUrl,
      orderId: result.orderId,
      referenceId: result.referenceId,
    });
  } catch (err: unknown) {
    const message = mapSquarePaymentError(err);
    console.error("[api/checkout] Error processing checkout:", message);
    return NextResponse.json(
      { error: message || "Unable to proceed to payment. Please check your items or try again." },
      { status: 400 }
    );
  }
}
