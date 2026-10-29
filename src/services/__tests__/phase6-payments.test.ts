import { NextRequest } from "next/server";
import {
  SquareService,
  SquareApiError,
  mapSquarePaymentError,
} from "../square";
import type { SquareConfig, MenuCatalogData } from "@/types";

describe("Phase 6 — Square Web Payments SDK Direct Processing", () => {
  const mockConfig: SquareConfig = {
    applicationId: "sq0idp-test-app-id",
    accessToken: "test-sandbox-token",
    locationId: "loc-dallas-107",
    environment: "sandbox",
  };

  const mockCatalog: MenuCatalogData = {
    categories: [{ id: "cat-1", name: "Rice Dishes", ordinal: 1 }],
    items: [
      {
        id: "item-jollof",
        name: "Jollof Rice",
        priceAmount: 1500,
        currency: "USD",
        variations: [
          { id: "var-reg", name: "Regular", priceAmount: 1500, currency: "USD" },
          { id: "var-large", name: "Large", priceAmount: 2200, currency: "USD" },
        ],
        isAvailable: true,
      },
    ],
    currency: "USD",
    fetchedAt: new Date().toISOString(),
  };

  const mockCustomer = {
    fullName: "Amara Okafor",
    email: "amara@example.com",
    phone: "+14697337701",
    notes: "Extra pepper sauce",
  };

  const mockValidatedCart = {
    items: [
      {
        itemId: "item-jollof",
        variationId: "var-reg",
        name: "Jollof Rice",
        variationName: "Regular",
        quantity: 2,
        unitPriceAmount: 1500,
        totalPriceAmount: 3000,
      },
    ],
    subtotalAmount: 3000,
    totalAmount: 3000,
    currency: "USD",
  };

  beforeEach(() => {
    jest.spyOn(SquareService, "getCatalog").mockResolvedValue(mockCatalog);
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  // =====================================================================
  // createOrder tests
  // =====================================================================

  describe("SquareService.createOrder", () => {
    test("creates order with correct structure including pickup fulfillment", async () => {
      const mockOrderResponse = {
        order: {
          id: "sq-order-abc123",
          location_id: "loc-dallas-107",
          reference_id: "FT-TEST001",
          state: "OPEN",
          total_money: { amount: 3000, currency: "USD" },
          line_items: [
            {
              name: "Jollof Rice",
              quantity: "2",
              base_price_money: { amount: 1500, currency: "USD" },
              total_money: { amount: 3000, currency: "USD" },
            },
          ],
          fulfillments: [
            {
              type: "PICKUP",
              pickup_details: {
                recipient: {
                  display_name: "Amara Okafor",
                  email_address: "amara@example.com",
                  phone_number: "+14697337701",
                },
                note: "Extra pepper sauce",
              },
            },
          ],
        },
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockOrderResponse,
        text: async () => JSON.stringify(mockOrderResponse),
      });

      const result = await SquareService.createOrder(
        {
          cart: mockValidatedCart,
          customer: mockCustomer,
          idempotencyKey: "ord_ft_test_idempotency_key",
          referenceId: "FT-TEST001",
        },
        mockConfig
      );

      expect(result.order).toBeDefined();
      expect(result.order?.id).toBe("sq-order-abc123");
      expect(result.order?.reference_id).toBe("FT-TEST001");
      expect(result.order?.state).toBe("OPEN");

      // Verify the POST body sent to Square
      const [url, fetchOptions] = (global.fetch as jest.Mock).mock.calls[0];
      expect(url).toContain("/v2/orders");
      const body = JSON.parse(fetchOptions.body);
      expect(body.order.location_id).toBe("loc-dallas-107");
      expect(body.order.fulfillments[0].type).toBe("PICKUP");
      expect(body.order.fulfillments[0].pickup_details.recipient.display_name).toBe("Amara Okafor");
      expect(body.idempotency_key).toBe("ord_ft_test_idempotency_key");
    });

    test("throws SquareApiError when order creation fails", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 422,
        text: async () =>
          JSON.stringify({
            errors: [
              { code: "INVALID_REQUEST_ERROR", detail: "Invalid location_id supplied." },
            ],
          }),
      });

      await expect(
        SquareService.createOrder(
          {
            cart: mockValidatedCart,
            customer: mockCustomer,
            idempotencyKey: "key-fail",
          },
          mockConfig
        )
      ).rejects.toBeInstanceOf(SquareApiError);
    });
  });

  // =====================================================================
  // createPayment tests
  // =====================================================================

  describe("SquareService.createPayment", () => {
    test("successful payment returns COMPLETED status with payment ID", async () => {
      const mockPaymentResponse = {
        payment: {
          id: "pay-completed-001",
          order_id: "sq-order-abc123",
          status: "COMPLETED",
          amount_money: { amount: 3000, currency: "USD" },
          receipt_number: "ABCD",
          receipt_url: "https://squareup.com/receipt/abc",
        },
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockPaymentResponse,
        text: async () => JSON.stringify(mockPaymentResponse),
      });

      const result = await SquareService.createPayment(
        {
          sourceId: "cnon:card-nonce-ok",
          orderId: "sq-order-abc123",
          amount: 3000,
          currency: "USD",
          customer: mockCustomer,
          idempotencyKey: "pay_ft_unique_key",
          referenceId: "FT-TEST001",
        },
        mockConfig
      );

      expect(result.payment).toBeDefined();
      expect(result.payment?.status).toBe("COMPLETED");
      expect(result.payment?.id).toBe("pay-completed-001");
      expect(result.payment?.order_id).toBe("sq-order-abc123");

      // Verify the POST body sent to Square
      const [url, fetchOptions] = (global.fetch as jest.Mock).mock.calls[0];
      expect(url).toContain("/v2/payments");
      const body = JSON.parse(fetchOptions.body);
      expect(body.source_id).toBe("cnon:card-nonce-ok");
      expect(body.amount_money.amount).toBe(3000);
      expect(body.amount_money.currency).toBe("USD");
      expect(body.order_id).toBe("sq-order-abc123");
      expect(body.idempotency_key).toBe("pay_ft_unique_key");
    });

    test("declined card returns FAILED status from Square", async () => {
      const mockDeclinedResponse = {
        errors: [
          {
            code: "CARD_DECLINED",
            detail: "Card declined.",
            category: "PAYMENT_METHOD_ERROR",
          },
        ],
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 402,
        text: async () => JSON.stringify(mockDeclinedResponse),
      });

      await expect(
        SquareService.createPayment(
          {
            sourceId: "cnon:card-nonce-declined",
            orderId: "sq-order-abc123",
            amount: 3000,
            currency: "USD",
            customer: mockCustomer,
            idempotencyKey: "pay_declined_key",
          },
          mockConfig
        )
      ).rejects.toBeInstanceOf(SquareApiError);
    });

    test("insufficient funds returns SquareApiError with INSUFFICIENT_FUNDS code", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 402,
        text: async () =>
          JSON.stringify({
            errors: [
              {
                code: "INSUFFICIENT_FUNDS",
                detail: "Insufficient funds to complete the transaction.",
                category: "PAYMENT_METHOD_ERROR",
              },
            ],
          }),
      });

      await expect(
        SquareService.createPayment(
          {
            sourceId: "cnon:card-nonce-insufficient",
            orderId: "sq-order-abc123",
            amount: 3000,
            currency: "USD",
            customer: mockCustomer,
            idempotencyKey: "pay_insufficient_key",
          },
          mockConfig
        )
      ).rejects.toMatchObject({
        errors: expect.arrayContaining([
          expect.objectContaining({ code: "INSUFFICIENT_FUNDS" }),
        ]),
      });
    });

    test("invalid payment token returns SquareApiError", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 400,
        text: async () =>
          JSON.stringify({
            errors: [
              {
                code: "INVALID_CARD_DATA",
                detail: "The card nonce has already been used or is not valid.",
                category: "INVALID_REQUEST_ERROR",
              },
            ],
          }),
      });

      await expect(
        SquareService.createPayment(
          {
            sourceId: "cnon:expired-or-used-nonce",
            orderId: "sq-order-abc123",
            amount: 3000,
            currency: "USD",
            customer: mockCustomer,
            idempotencyKey: "pay_invalid_token_key",
          },
          mockConfig
        )
      ).rejects.toBeInstanceOf(SquareApiError);
    });

    test("idempotency key reuse returns appropriate SquareApiError", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 400,
        text: async () =>
          JSON.stringify({
            errors: [
              {
                code: "IDEMPOTENCY_KEY_REUSED",
                detail: "This idempotency key has already been used.",
                category: "INVALID_REQUEST_ERROR",
              },
            ],
          }),
      });

      await expect(
        SquareService.createPayment(
          {
            sourceId: "cnon:card-nonce-ok",
            orderId: "sq-order-abc123",
            amount: 3000,
            currency: "USD",
            customer: mockCustomer,
            idempotencyKey: "already_used_key",
          },
          mockConfig
        )
      ).rejects.toMatchObject({
        errors: expect.arrayContaining([
          expect.objectContaining({ code: "IDEMPOTENCY_KEY_REUSED" }),
        ]),
      });
    });
  });

  // =====================================================================
  // mapSquarePaymentError tests
  // =====================================================================

  describe("mapSquarePaymentError", () => {
    test("maps CARD_DECLINED to customer-friendly message", () => {
      const err = new SquareApiError(402, "Card declined.", [
        { code: "CARD_DECLINED", detail: "Card declined.", category: "PAYMENT_METHOD_ERROR" },
      ]);
      expect(mapSquarePaymentError(err)).toContain("declined");
    });

    test("maps INSUFFICIENT_FUNDS to customer-friendly message", () => {
      const err = new SquareApiError(402, "Insufficient funds.", [
        { code: "INSUFFICIENT_FUNDS", detail: "Insufficient funds.", category: "PAYMENT_METHOD_ERROR" },
      ]);
      expect(mapSquarePaymentError(err)).toContain("insufficient funds");
    });

    test("maps CVV_FAILURE to customer-friendly message", () => {
      const err = new SquareApiError(402, "CVV mismatch.", [
        { code: "CVV_FAILURE", detail: "CVV mismatch.", category: "PAYMENT_METHOD_ERROR" },
      ]);
      expect(mapSquarePaymentError(err)).toContain("CVV");
    });

    test("maps CARD_EXPIRED to customer-friendly message", () => {
      const err = new SquareApiError(402, "Card expired.", [
        { code: "CARD_EXPIRED", detail: "Card expired.", category: "PAYMENT_METHOD_ERROR" },
      ]);
      expect(mapSquarePaymentError(err)).toContain("expired");
    });

    test("maps IDEMPOTENCY_KEY_REUSED to customer-friendly message", () => {
      const err = new SquareApiError(400, "Key reused.", [
        { code: "IDEMPOTENCY_KEY_REUSED", detail: "Key reused.", category: "INVALID_REQUEST_ERROR" },
      ]);
      expect(mapSquarePaymentError(err)).toContain("already submitted");
    });

    test("returns generic message for unknown error code", () => {
      const err = new SquareApiError(500, "Server error.", [
        { code: "UNKNOWN_ERROR_CODE", category: "API_ERROR" },
      ]);
      const msg = mapSquarePaymentError(err);
      expect(msg.length).toBeGreaterThan(10);
    });

    test("falls back to Error.message for non-SquareApiError", () => {
      const err = new Error("Network connection lost");
      expect(mapSquarePaymentError(err)).toBe("Network connection lost");
    });

    test("falls back to generic string for completely unknown error", () => {
      expect(mapSquarePaymentError("something went wrong")).toContain("unexpected error");
    });
  });

  // =====================================================================
  // Full Direct Payment Flow: createOrder + createPayment end-to-end
  // =====================================================================

  describe("Direct Payment Flow (createOrder → createPayment → verify)", () => {
    test("successful end-to-end: order created, payment completed, verification passes", async () => {
      // Step 1: createOrder
      const mockOrderResponse = {
        order: {
          id: "sq-order-e2e-001",
          location_id: "loc-dallas-107",
          reference_id: "FT-E2E001",
          state: "OPEN",
          total_money: { amount: 3000, currency: "USD" },
          tenders: [],
        },
      };

      // Step 2: createPayment (charge nonce)
      const mockPaymentResponse = {
        payment: {
          id: "pay-e2e-001",
          order_id: "sq-order-e2e-001",
          status: "COMPLETED",
          amount_money: { amount: 3000, currency: "USD" },
        },
      };

      // Step 3: verifyOrderPayment — retrieves updated order with tenders
      const mockVerifyOrderResponse = {
        order: {
          id: "sq-order-e2e-001",
          location_id: "loc-dallas-107",
          reference_id: "FT-E2E001",
          state: "OPEN",
          total_money: { amount: 3000, currency: "USD" },
          line_items: [
            {
              name: "Jollof Rice",
              quantity: "2",
              base_price_money: { amount: 1500, currency: "USD" },
              total_money: { amount: 3000, currency: "USD" },
            },
          ],
          fulfillments: [
            {
              type: "PICKUP",
              pickup_details: {
                recipient: {
                  display_name: "Amara Okafor",
                  email_address: "amara@example.com",
                  phone_number: "+14697337701",
                },
                note: "Extra pepper sauce",
              },
            },
          ],
          tenders: [{ id: "t-e2e-001", payment_id: "pay-e2e-001" }],
        },
      };

      const mockVerifyPaymentResponse = {
        payment: {
          id: "pay-e2e-001",
          order_id: "sq-order-e2e-001",
          status: "COMPLETED",
          amount_money: { amount: 3000, currency: "USD" },
        },
      };

      (global.fetch as jest.Mock)
        .mockResolvedValueOnce({ ok: true, json: async () => mockOrderResponse })
        .mockResolvedValueOnce({ ok: true, json: async () => mockPaymentResponse });

      jest.spyOn(SquareService, "retrieveOrder").mockResolvedValue(mockVerifyOrderResponse);
      jest.spyOn(SquareService, "retrievePayment").mockResolvedValue(mockVerifyPaymentResponse);

      // Create order
      const orderRes = await SquareService.createOrder(
        {
          cart: mockValidatedCart,
          customer: mockCustomer,
          idempotencyKey: "ord_e2e_001",
          referenceId: "FT-E2E001",
        },
        mockConfig
      );
      expect(orderRes.order?.id).toBe("sq-order-e2e-001");

      // Create payment
      const paymentRes = await SquareService.createPayment(
        {
          sourceId: "cnon:card-nonce-ok",
          orderId: "sq-order-e2e-001",
          amount: 3000,
          currency: "USD",
          customer: mockCustomer,
          idempotencyKey: "pay_e2e_001",
          referenceId: "FT-E2E001",
        },
        mockConfig
      );
      expect(paymentRes.payment?.status).toBe("COMPLETED");

      // Verify payment authoritatively
      const verified = await SquareService.verifyOrderPayment("sq-order-e2e-001", mockConfig);
      expect(verified.paymentStatus).toBe("COMPLETED");
      expect(verified.orderId).toBe("sq-order-e2e-001");
      expect(verified.referenceId).toBe("FT-E2E001");
      expect(verified.totalAmount).toBe(3000);
    });

    test("network failure during payment does not confirm order (cart must be preserved)", async () => {
      // Order created successfully
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          order: {
            id: "sq-order-network-fail",
            location_id: "loc-dallas-107",
            state: "OPEN",
            total_money: { amount: 3000, currency: "USD" },
          },
        }),
      });

      // Payment call fails with network error
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error("Network request failed"));

      await SquareService.createOrder(
        { cart: mockValidatedCart, customer: mockCustomer, idempotencyKey: "ord_netfail" },
        mockConfig
      );

      // Payment should throw — cart is NOT cleared (application logic responsibility)
      await expect(
        SquareService.createPayment(
          {
            sourceId: "cnon:card-nonce-ok",
            orderId: "sq-order-network-fail",
            amount: 3000,
            currency: "USD",
            customer: mockCustomer,
            idempotencyKey: "pay_netfail",
          },
          mockConfig
        )
      ).rejects.toThrow("Network request failed");
    });

    test("duplicate payment attempt is handled via idempotency key reuse error", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 400,
        text: async () =>
          JSON.stringify({
            errors: [
              {
                code: "IDEMPOTENCY_KEY_REUSED",
                detail: "This idempotency key has already been used to create a payment.",
                category: "INVALID_REQUEST_ERROR",
              },
            ],
          }),
      });

      const error = await SquareService.createPayment(
        {
          sourceId: "cnon:card-nonce-ok",
          orderId: "sq-order-dup",
          amount: 3000,
          currency: "USD",
          customer: mockCustomer,
          idempotencyKey: "duplicate_key_already_used",
        },
        mockConfig
      ).catch((e) => e);

      expect(error).toBeInstanceOf(SquareApiError);
      expect(error.errors[0].code).toBe("IDEMPOTENCY_KEY_REUSED");
      // Friendly message should tell the customer they may have already been charged
      expect(mapSquarePaymentError(error)).toContain("already submitted");
    });

    test("retry of successful payment recovers order without creating second charge", async () => {
      // Order already has completed tender from the first attempt
      const mockOrderWithTender = {
        order: {
          id: "sq-order-recovered-001",
          location_id: "loc-dallas-107",
          reference_id: "FT-RECOVER01",
          state: "OPEN",
          total_money: { amount: 3000, currency: "USD" },
          tenders: [
            {
              id: "tender-existing-001",
              payment_id: "pay-recovered-001",
              amount_money: { amount: 3000, currency: "USD" },
            },
          ],
        },
      };

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockOrderWithTender,
      });

      // Customer retried with the exact same order idempotency key
      const result = await SquareService.createOrder(
        {
          cart: mockValidatedCart,
          customer: mockCustomer,
          idempotencyKey: "ord_attempt_stable_id",
          referenceId: "FT-RECOVER01",
        },
        mockConfig
      );

      // Order is retrieved
      expect(result.order?.id).toBe("sq-order-recovered-001");
      expect(result.order?.tenders).toHaveLength(1);
      expect(result.order?.tenders?.[0].payment_id).toBe("pay-recovered-001");

      jest.spyOn(SquareService, "retrieveOrder").mockResolvedValue(mockOrderWithTender);
      jest.spyOn(SquareService, "retrievePayment").mockResolvedValue({
        payment: {
          id: "pay-recovered-001",
          order_id: "sq-order-recovered-001",
          status: "COMPLETED",
          amount_money: { amount: 3000, currency: "USD" },
        },
      });

      const verified = await SquareService.verifyOrderPayment("sq-order-recovered-001", mockConfig);
      expect(verified.paymentStatus).toBe("COMPLETED");
      expect(verified.paymentId).toBe("pay-recovered-001");
    });

    test("uncertain payment status is reported as PENDING without marking as paid", async () => {
      const mockPendingOrder = {
        order: {
          id: "sq-order-pending-001",
          location_id: "loc-dallas-107",
          state: "OPEN",
          total_money: { amount: 3000, currency: "USD" },
          tenders: [
            {
              id: "tender-pending-001",
              payment_id: "pay-pending-001",
              amount_money: { amount: 3000, currency: "USD" },
            },
          ],
        },
      };

      jest.spyOn(SquareService, "retrieveOrder").mockResolvedValueOnce(mockPendingOrder);
      jest.spyOn(SquareService, "retrievePayment").mockResolvedValueOnce({
        payment: {
          id: "pay-pending-001",
          order_id: "sq-order-pending-001",
          status: "PENDING",
          amount_money: { amount: 3000, currency: "USD" },
        },
      });

      const verified = await SquareService.verifyOrderPayment("sq-order-pending-001", mockConfig);
      // Status remains PENDING — cart must NOT be cleared
      expect(verified.paymentStatus).toBe("PENDING");
      expect(verified.paymentStatus).not.toBe("COMPLETED");
    });
  });

  // =====================================================================
  // API Route: /api/checkout — Consistency & Recovery
  // =====================================================================
  describe("API Route: /api/checkout consistency and recovery", () => {
    // Dynamically require route handler to avoid module execution ordering issues
    let POST: typeof import("@/app/api/checkout/route").POST;

    beforeAll(async () => {
      process.env.SQUARE_ACCESS_TOKEN = "test-token";
      process.env.SQUARE_LOCATION_ID = "loc-dallas-107";
      process.env.SQUARE_APPLICATION_ID = "sq0idp-test";
      process.env.SQUARE_ENVIRONMENT = "sandbox";
      const routeModule = await import("@/app/api/checkout/route");
      POST = routeModule.POST;
    });

    test("recovers completed payment on interrupted attempt without charging again", async () => {
      jest.spyOn(SquareService, "validateAndPriceCart").mockResolvedValueOnce(mockValidatedCart);
      jest.spyOn(SquareService, "createOrder").mockResolvedValueOnce({
        order: {
          id: "sq-order-recovered-123",
          location_id: "loc-dallas-107",
          state: "OPEN",
          total_money: { amount: 3000, currency: "USD" },
          tenders: [
            {
              id: "tender-1",
              payment_id: "pay-123",
            },
          ],
        },
      });
      jest.spyOn(SquareService, "retrievePayment").mockResolvedValueOnce({
        payment: {
          id: "pay-123",
          status: "COMPLETED",
          amount_money: { amount: 3000, currency: "USD" },
        },
      });

      const spyCreatePayment = jest.spyOn(SquareService, "createPayment");

      const req = {
        json: async () => ({
          items: [{ itemId: "item-jollof", variationId: "var-reg", quantity: 2 }],
          customer: mockCustomer,
          checkoutAttemptId: "attempt-xyz-123",
          sourceId: "cnon:card-nonce-ok",
        }),
      } as unknown as NextRequest;

      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(200);
      expect(data.success).toBe(true);
      expect(data.recovered).toBe(true);
      expect(data.paymentId).toBe("pay-123");
      // SquareService.createPayment must NOT have been called!
      expect(spyCreatePayment).not.toHaveBeenCalled();
    });

    test("returns 409 PENDING when order tender payment is currently pending", async () => {
      jest.spyOn(SquareService, "validateAndPriceCart").mockResolvedValueOnce(mockValidatedCart);
      jest.spyOn(SquareService, "createOrder").mockResolvedValueOnce({
        order: {
          id: "sq-order-pending-123",
          location_id: "loc-dallas-107",
          state: "OPEN",
          total_money: { amount: 3000, currency: "USD" },
          tenders: [
            {
              id: "tender-1",
              payment_id: "pay-pending-123",
            },
          ],
        },
      });
      jest.spyOn(SquareService, "retrievePayment").mockResolvedValueOnce({
        payment: {
          id: "pay-pending-123",
          status: "PENDING",
          amount_money: { amount: 3000, currency: "USD" },
        },
      });

      const spyCreatePayment = jest.spyOn(SquareService, "createPayment");

      const req = {
        json: async () => ({
          items: [{ itemId: "item-jollof", variationId: "var-reg", quantity: 2 }],
          customer: mockCustomer,
          checkoutAttemptId: "attempt-pending-123",
          sourceId: "cnon:card-nonce-ok",
        }),
      } as unknown as NextRequest;

      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(409);
      expect(data.status).toBe("PENDING");
      expect(data.recovered).toBe(true);
      expect(spyCreatePayment).not.toHaveBeenCalled();
    });

    test("rejects attempt reuse when customer details do not match existing order (mismatch)", async () => {
      jest.spyOn(SquareService, "validateAndPriceCart").mockResolvedValueOnce(mockValidatedCart);
      jest.spyOn(SquareService, "createOrder").mockResolvedValueOnce({
        order: {
          id: "sq-order-mismatch-123",
          location_id: "loc-dallas-107",
          state: "OPEN",
          total_money: { amount: 3000, currency: "USD" },
          fulfillments: [
            {
              type: "PICKUP",
              pickup_details: {
                recipient: {
                  display_name: "Original Customer",
                  email_address: "original@example.com",
                  phone_number: "+14690000000",
                },
              },
            },
          ],
        },
      });

      const spyCreatePayment = jest.spyOn(SquareService, "createPayment");

      // Customer changed details but attempted to reuse old checkoutAttemptId
      const req = {
        json: async () => ({
          items: [{ itemId: "item-jollof", variationId: "var-reg", quantity: 2 }],
          customer: {
            fullName: "Different Customer",
            email: "different@example.com",
            phone: "+14691112222",
          },
          checkoutAttemptId: "attempt-reused-old",
          sourceId: "cnon:card-nonce-ok",
        }),
      } as unknown as NextRequest;

      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(409);
      expect(data.mismatch).toBe(true);
      expect(data.error).toContain("Customer pickup details have changed");
      expect(spyCreatePayment).not.toHaveBeenCalled();
    });

    test("rejects attempt reuse when cart amount does not match existing order (mismatch)", async () => {
      jest.spyOn(SquareService, "validateAndPriceCart").mockResolvedValueOnce(mockValidatedCart);
      jest.spyOn(SquareService, "createOrder").mockResolvedValueOnce({
        order: {
          id: "sq-order-cart-mismatch",
          location_id: "loc-dallas-107",
          state: "OPEN",
          total_money: { amount: 5000, currency: "USD" }, // Old order had $50.00
        },
      });

      const spyCreatePayment = jest.spyOn(SquareService, "createPayment");

      const req = {
        json: async () => ({
          items: [{ itemId: "item-jollof", variationId: "var-reg", quantity: 2 }], // Current cart is $30.00
          customer: mockCustomer,
          checkoutAttemptId: "attempt-cart-mismatch",
          sourceId: "cnon:card-nonce-ok",
        }),
      } as unknown as NextRequest;

      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(409);
      expect(data.mismatch).toBe(true);
      expect(data.error).toContain("Cart items or quantities have changed");
      expect(spyCreatePayment).not.toHaveBeenCalled();
    });
  });
});
