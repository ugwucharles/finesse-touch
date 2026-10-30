import { NextRequest, NextResponse } from "next/server";
import {
  getSquareConfig,
  isSquareConfigured,
  SquareService,
  SquareApiError,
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

    let body: CheckoutClientPayload;
    try {
      body = (await req.json()) as CheckoutClientPayload;
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload format." },
        { status: 400 }
      );
    }

    if (!body || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: "Your cart is empty. Please select menu items to order." },
        { status: 400 }
      );
    }

    if (
      !body.customer ||
      typeof body.customer.fullName !== "string" ||
      typeof body.customer.email !== "string" ||
      typeof body.customer.phone !== "string" ||
      !body.customer.fullName.trim() ||
      !body.customer.email.trim() ||
      !body.customer.phone.trim()
    ) {
      return NextResponse.json(
        { error: "Please provide your full name, email address, and phone number for pickup." },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.customer.email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Phone number validation (minimum 10 digits)
    const phoneDigits = body.customer.phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    const config = getSquareConfig();

    // Revalidate all products and prices server-side using Square Catalog
    const validatedCart = await SquareService.validateAndPriceCart(body.items, config);

    // Require Square Web Payments token (single authoritative payment flow)
    if (!body.sourceId) {
      return NextResponse.json(
        { error: "Missing payment token. Please complete your payment using the secure card or digital wallet form." },
        { status: 400 }
      );
    }

    // Stable checkout attempt ID (A1: Idempotency & Retry Safety)
    const checkoutAttemptId =
      body.checkoutAttemptId ||
      body.idempotencyKey ||
      `ft_att_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    // Derive stable, separate Square order and payment idempotency keys
    const orderIdempotencyKey = `ord_attempt_${checkoutAttemptId}`;
    const paymentIdempotencyKey = `pay_attempt_${checkoutAttemptId}`;
    const referenceId = `FT-${checkoutAttemptId.replace(/[^a-zA-Z0-9]/g, "").slice(-8).toUpperCase()}`;

    // 1. Create or retrieve Square Order idempotently
    const orderRes = await SquareService.createOrder(
      {
        cart: validatedCart,
        customer: body.customer,
        idempotencyKey: orderIdempotencyKey,
        referenceId,
      },
      config
    );

    const order = orderRes.order;
    if (!order || !order.id) {
      throw new Error("Unable to create order in Square.");
    }

    // Checkout Attempt Consistency Check:
    // If an existing order was retrieved for this checkoutAttemptId, ensure its total
    // and customer pickup details match the current checkout request.
    const orderTotalAmount =
      order.total_money?.amount !== undefined ? Number(order.total_money.amount) : null;
    if (orderTotalAmount !== null && orderTotalAmount !== validatedCart.totalAmount) {
      return NextResponse.json(
        {
          error:
            "Cart items or quantities have changed since this payment attempt was started. A new payment attempt is required.",
          mismatch: true,
        },
        { status: 409 }
      );
    }

    const pickupRecipient = order.fulfillments?.[0]?.pickup_details?.recipient;
    if (pickupRecipient) {
      const normalize = (s?: string | null) => (s || "").trim().toLowerCase();
      const normalizePhone = (p?: string | null) => (p || "").replace(/\D/g, "");

      const nameMatch =
        !pickupRecipient.display_name ||
        normalize(pickupRecipient.display_name) === normalize(body.customer.fullName);
      const emailMatch =
        !pickupRecipient.email_address ||
        normalize(pickupRecipient.email_address) === normalize(body.customer.email);
      const phoneMatch =
        !pickupRecipient.phone_number ||
        normalizePhone(pickupRecipient.phone_number) === normalizePhone(body.customer.phone);

      if (!nameMatch || !emailMatch || !phoneMatch) {
        return NextResponse.json(
          {
            error:
              "Customer pickup details have changed since this payment attempt was initiated. A new payment attempt is required.",
            mismatch: true,
          },
          { status: 409 }
        );
      }
    }

    // 2. Check if this order was already charged in an earlier interrupted attempt (A2: Uncertain Outcome Recovery)
    if (order.tenders && order.tenders.length > 0) {
      for (const tender of order.tenders) {
        if (tender.payment_id) {
          try {
            const payRes = await SquareService.retrievePayment(tender.payment_id, config);
            const pay = payRes.payment;
            if (pay && pay.status === "COMPLETED") {
              // Order was already successfully paid in a previous request whose response was lost!
              // Return authoritative success without charging customer again.
              return NextResponse.json({
                success: true,
                orderId: order.id,
                paymentId: pay.id,
                referenceId: order.reference_id || referenceId,
                status: "COMPLETED",
                recovered: true,
              });
            }

            if (pay && (pay.status === "PENDING" || pay.status === "APPROVED")) {
              // Payment is authorized/pending capture — do NOT charge again and do NOT treat as completed yet.
              return NextResponse.json(
                {
                  error:
                    "Your payment attempt is currently being processed by Square. Please wait a moment and refresh your order receipt.",
                  orderId: order.id,
                  paymentId: pay.id,
                  referenceId: order.reference_id || referenceId,
                  status: "PENDING",
                  recovered: true,
                },
                { status: 409 }
              );
            }
          } catch {
            // Continue inspecting or proceed to charge
          }
        }
      }
    }

    // 3. Process payment using the derived stable payment idempotency key
    try {
      const paymentRes = await SquareService.createPayment(
        {
          sourceId: body.sourceId,
          orderId: order.id,
          amount: validatedCart.totalAmount,
          currency: "USD",
          customer: body.customer,
          idempotencyKey: paymentIdempotencyKey,
          referenceId,
        },
        config
      );

      const payment = paymentRes.payment;
      if (!payment) {
        throw new Error("Square did not return payment confirmation.");
      }

      if (payment.status === "FAILED" || payment.status === "CANCELED") {
        return NextResponse.json(
          {
            error: "Payment was declined or canceled by your bank or card issuer. Please use another card.",
            orderId: order.id,
            status: payment.status,
          },
          { status: 402 }
        );
      }

      if (payment.status === "PENDING" || payment.status === "APPROVED") {
        return NextResponse.json(
          {
            error:
              "Payment is currently pending capture with your bank or Square. Please allow a moment for confirmation.",
            orderId: order.id,
            paymentId: payment.id,
            referenceId: order.reference_id || referenceId,
            status: "PENDING",
          },
          { status: 202 }
        );
      }

      return NextResponse.json({
        success: true,
        orderId: order.id,
        paymentId: payment.id,
        referenceId: order.reference_id || referenceId,
        status: payment.status,
      });
    } catch (payErr: unknown) {
      // If Square rejects with IDEMPOTENCY_KEY_REUSED, re-fetch order to verify state
      const errMessage = payErr instanceof Error ? payErr.message : "";
      const isIdempotencyReused =
        (payErr instanceof SquareApiError &&
          payErr.errors?.some((e) => e.code === "IDEMPOTENCY_KEY_REUSED")) ||
        errMessage.includes("IDEMPOTENCY_KEY_REUSED");

      if (isIdempotencyReused) {
        try {
          const refreshedOrderRes = await SquareService.retrieveOrder(order.id, config);
          const refreshedOrder = refreshedOrderRes.order;
          if (refreshedOrder?.tenders && refreshedOrder.tenders.length > 0) {
            for (const tender of refreshedOrder.tenders) {
              if (tender.payment_id) {
                const payRes = await SquareService.retrievePayment(tender.payment_id, config);
                if (payRes.payment?.status === "COMPLETED") {
                  return NextResponse.json({
                    success: true,
                    orderId: order.id,
                    paymentId: payRes.payment.id,
                    referenceId: order.reference_id || referenceId,
                    status: "COMPLETED",
                    recovered: true,
                  });
                }
                if (
                  payRes.payment?.status === "APPROVED" ||
                  payRes.payment?.status === "PENDING"
                ) {
                  return NextResponse.json(
                    {
                      error:
                        "Your payment attempt is currently being processed by Square. Please wait a moment and refresh your order receipt.",
                      orderId: order.id,
                      paymentId: payRes.payment.id,
                      referenceId: order.reference_id || referenceId,
                      status: "PENDING",
                      recovered: true,
                    },
                    { status: 409 }
                  );
                }
              }
            }
          }
        } catch {
          // If retrieval fails, report pending state
        }

        return NextResponse.json(
          {
            error: "Your payment attempt is currently being processed by Square. Please wait a moment and refresh your order receipt.",
            orderId: order.id,
            status: "PENDING",
          },
          { status: 409 }
        );
      }

      throw payErr;
    }
  } catch (err: unknown) {
    const message = mapSquarePaymentError(err);
    console.error("[api/checkout] Error processing checkout:", message);
    return NextResponse.json(
      { error: message || "Unable to proceed to payment. Please check your items or try again." },
      { status: 400 }
    );
  }
}
