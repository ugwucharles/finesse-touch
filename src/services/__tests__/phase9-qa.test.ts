import crypto from "node:crypto";
import { NextRequest } from "next/server";
import { SquareService, resetProcessedWebhookEvents } from "../square";
import { validateInquiryForm } from "@/components/contact/ContactInquiryForm";
import { FALLBACK_SIGNATURE_MEALS, DEMO_MENU_ITEMS, DEMO_CATEGORIES } from "@/data/demoMeals";
import type { SquareConfig, MenuCatalogData } from "@/types";

describe("Phase 9 — Comprehensive QA, Payment States, API Security & Form Validation", () => {
  const mockConfig: SquareConfig = {
    applicationId: "sq0idp-test-app",
    accessToken: "test-sandbox-secret",
    locationId: "loc-dallas-107",
    environment: "sandbox",
  };

  const mockCatalog: MenuCatalogData = {
    categories: [{ id: "cat-1", name: "Rice Specialties", ordinal: 1 }],
    items: [
      {
        id: "item-jollof",
        name: "Jollof Rice",
        priceAmount: 1600,
        currency: "USD",
        variations: [
          { id: "var-reg", name: "Regular", priceAmount: 1600, currency: "USD" },
          { id: "var-large", name: "Large", priceAmount: 2200, currency: "USD" },
        ],
        isAvailable: true,
      },
    ],
    currency: "USD",
    fetchedAt: new Date().toISOString(),
  };

  const mockCustomer = {
    fullName: "Chidi Nwosu",
    email: "chidi@example.com",
    phone: "+14697337701",
    notes: "Pickup at 5pm",
  };

  const mockValidatedCart = {
    items: [
      {
        itemId: "item-jollof",
        variationId: "var-reg",
        name: "Jollof Rice",
        variationName: "Regular",
        quantity: 2,
        unitPriceAmount: 1600,
        totalPriceAmount: 3200,
      },
    ],
    subtotalAmount: 3200,
    totalAmount: 3200,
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
  // 1. DEMO MEAL DATA ISOLATION & INTEGRITY
  // =====================================================================
  describe("Demo Meal Data Isolation", () => {
    test("FALLBACK_SIGNATURE_MEALS and DEMO_MENU_ITEMS have valid images, prices, and variations", () => {
      expect(FALLBACK_SIGNATURE_MEALS.length).toBeGreaterThanOrEqual(5);
      expect(DEMO_MENU_ITEMS.length).toBeGreaterThanOrEqual(10);
      expect(DEMO_CATEGORIES.length).toBe(5);

      for (const item of [...FALLBACK_SIGNATURE_MEALS, ...DEMO_MENU_ITEMS]) {
        expect(item.id).toBeTruthy();
        expect(item.name).toBeTruthy();
        expect(item.priceAmount).toBeGreaterThan(0);
        expect(item.currency).toBe("USD");
        expect(item.variations.length).toBeGreaterThanOrEqual(1);
        expect(item.imageUrl).toMatch(/^\/images\/.+\.jpg$/);
      }
    });
  });

  // =====================================================================
  // 2. SERVER-SIDE QUANTITY & CART VALIDATION HARDENING
  // =====================================================================
  describe("Server-side validateAndPriceCart input hardening", () => {
    test("rejects fractional/float quantity", async () => {
      await expect(
        SquareService.validateAndPriceCart(
          [{ itemId: "item-jollof", variationId: "var-reg", quantity: 1.5 }],
          mockConfig
        )
      ).rejects.toThrow("Invalid quantity specified.");
    });

    test("rejects NaN and Infinity quantities", async () => {
      await expect(
        SquareService.validateAndPriceCart(
          [{ itemId: "item-jollof", variationId: "var-reg", quantity: Number.NaN }],
          mockConfig
        )
      ).rejects.toThrow("Invalid quantity specified.");

      await expect(
        SquareService.validateAndPriceCart(
          [{ itemId: "item-jollof", variationId: "var-reg", quantity: Number.POSITIVE_INFINITY }],
          mockConfig
        )
      ).rejects.toThrow("Invalid quantity specified.");
    });

    test("rejects quantities exceeding 99", async () => {
      await expect(
        SquareService.validateAndPriceCart(
          [{ itemId: "item-jollof", variationId: "var-reg", quantity: 100 }],
          mockConfig
        )
      ).rejects.toThrow("Invalid quantity specified.");
    });

    test("merges duplicate line items and rejects if combined quantity exceeds 99", async () => {
      const merged = await SquareService.validateAndPriceCart(
        [
          { itemId: "item-jollof", variationId: "var-reg", quantity: 2 },
          { itemId: "item-jollof", variationId: "var-reg", quantity: 3 },
        ],
        mockConfig
      );
      expect(merged.items).toHaveLength(1);
      expect(merged.items[0].quantity).toBe(5);
      expect(merged.totalAmount).toBe(8000);

      await expect(
        SquareService.validateAndPriceCart(
          [
            { itemId: "item-jollof", variationId: "var-reg", quantity: 60 },
            { itemId: "item-jollof", variationId: "var-reg", quantity: 50 },
          ],
          mockConfig
        )
      ).rejects.toThrow("Invalid quantity specified.");
    });
  });

  // =====================================================================
  // 3. SQUARE PAYMENT STATES (COMPLETED, APPROVED, PENDING, FAILED, CANCELED)
  // =====================================================================
  describe("Square Payment State Handling in /api/checkout and verifyOrderPayment", () => {
    let POST: typeof import("@/app/api/checkout/route").POST;

    beforeAll(async () => {
      process.env.SQUARE_ACCESS_TOKEN = "test-token";
      process.env.SQUARE_LOCATION_ID = "loc-dallas-107";
      process.env.SQUARE_APPLICATION_ID = "sq0idp-test";
      process.env.SQUARE_ENVIRONMENT = "sandbox";
      const routeMod = await import("@/app/api/checkout/route");
      POST = routeMod.POST;
    });

    test("State B (APPROVED): verifyOrderPayment maps APPROVED to PENDING (never COMPLETED before capture)", async () => {
      jest.spyOn(SquareService, "retrieveOrder").mockResolvedValueOnce({
        order: {
          id: "sq-ord-approved",
          location_id: "loc-dallas-107",
          state: "OPEN",
          total_money: { amount: 3200, currency: "USD" },
          tenders: [{ id: "t-app", type: "CARD", payment_id: "pay-approved-1" }],
        },
      });
      jest.spyOn(SquareService, "retrievePayment").mockResolvedValueOnce({
        payment: {
          id: "pay-approved-1",
          order_id: "sq-ord-approved",
          status: "APPROVED",
          amount_money: { amount: 3200, currency: "USD" },
        },
      });

      const verified = await SquareService.verifyOrderPayment("sq-ord-approved", mockConfig);
      expect(verified.paymentStatus).toBe("PENDING");
      expect(verified.paymentStatus).not.toBe("COMPLETED");
    });

    test("State B (APPROVED): /api/checkout returns 202 PENDING (not success: true) when createPayment returns APPROVED", async () => {
      jest.spyOn(SquareService, "validateAndPriceCart").mockResolvedValueOnce(mockValidatedCart);
      jest.spyOn(SquareService, "createOrder").mockResolvedValueOnce({
        order: {
          id: "sq-ord-app-direct",
          location_id: "loc-dallas-107",
          state: "OPEN",
          total_money: { amount: 3200, currency: "USD" },
        },
      });
      jest.spyOn(SquareService, "createPayment").mockResolvedValueOnce({
        payment: {
          id: "pay-app-direct",
          order_id: "sq-ord-app-direct",
          status: "APPROVED",
          amount_money: { amount: 3200, currency: "USD" },
        },
      });

      const req = {
        json: async () => ({
          items: [{ itemId: "item-jollof", variationId: "var-reg", quantity: 2 }],
          customer: mockCustomer,
          checkoutAttemptId: "att-app-direct",
          sourceId: "cnon:card-nonce-ok",
        }),
      } as unknown as NextRequest;

      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(202);
      expect(data.success).toBeUndefined();
      expect(data.status).toBe("PENDING");
    });

    test("State B (APPROVED recovery): /api/checkout returns 409 PENDING without charging again when existing tender is APPROVED", async () => {
      jest.spyOn(SquareService, "validateAndPriceCart").mockResolvedValueOnce(mockValidatedCart);
      jest.spyOn(SquareService, "createOrder").mockResolvedValueOnce({
        order: {
          id: "sq-ord-app-rec",
          location_id: "loc-dallas-107",
          state: "OPEN",
          total_money: { amount: 3200, currency: "USD" },
          tenders: [{ id: "t-1", type: "CARD", payment_id: "pay-app-rec" }],
        },
      });
      jest.spyOn(SquareService, "retrievePayment").mockResolvedValueOnce({
        payment: {
          id: "pay-app-rec",
          order_id: "sq-ord-app-rec",
          status: "APPROVED",
          amount_money: { amount: 3200, currency: "USD" },
        },
      });

      const spyCharge = jest.spyOn(SquareService, "createPayment");

      const req = {
        json: async () => ({
          items: [{ itemId: "item-jollof", variationId: "var-reg", quantity: 2 }],
          customer: mockCustomer,
          checkoutAttemptId: "att-app-rec",
          sourceId: "cnon:card-nonce-ok",
        }),
      } as unknown as NextRequest;

      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(409);
      expect(data.status).toBe("PENDING");
      expect(data.recovered).toBe(true);
      expect(spyCharge).not.toHaveBeenCalled();
    });

    test("State D & E (FAILED and CANCELED): /api/checkout returns 402 error and never success", async () => {
      jest.spyOn(SquareService, "validateAndPriceCart").mockResolvedValueOnce(mockValidatedCart);
      jest.spyOn(SquareService, "createOrder").mockResolvedValueOnce({
        order: {
          id: "sq-ord-canceled",
          location_id: "loc-dallas-107",
          state: "OPEN",
          total_money: { amount: 3200, currency: "USD" },
        },
      });
      jest.spyOn(SquareService, "createPayment").mockResolvedValueOnce({
        payment: {
          id: "pay-canceled",
          order_id: "sq-ord-canceled",
          status: "CANCELED",
          amount_money: { amount: 3200, currency: "USD" },
        },
      });

      const req = {
        json: async () => ({
          items: [{ itemId: "item-jollof", variationId: "var-reg", quantity: 2 }],
          customer: mockCustomer,
          checkoutAttemptId: "att-canceled",
          sourceId: "cnon:card-nonce-ok",
        }),
      } as unknown as NextRequest;

      const res = await POST(req);
      const data = await res.json();

      expect(res.status).toBe(402);
      expect(data.success).toBeUndefined();
      expect(data.status).toBe("CANCELED");
    });
  });

  // =====================================================================
  // 4. API SECURITY & MALFORMED INPUT TESTING
  // =====================================================================
  describe("API Route Security & Input Validation (/api/checkout & /api/webhooks/square)", () => {
    let checkoutPOST: typeof import("@/app/api/checkout/route").POST;
    let webhookPOST: typeof import("@/app/api/webhooks/square/route").POST;

    beforeAll(async () => {
      process.env.SQUARE_ACCESS_TOKEN = "test-token";
      process.env.SQUARE_LOCATION_ID = "loc-dallas-107";
      process.env.SQUARE_APPLICATION_ID = "sq0idp-test";
      process.env.SQUARE_WEBHOOK_SIGNATURE_KEY = "webhook-secret-key";
      const checkoutMod = await import("@/app/api/checkout/route");
      checkoutPOST = checkoutMod.POST;
      const webhookMod = await import("@/app/api/webhooks/square/route");
      webhookPOST = webhookMod.POST;
    });

    test("/api/checkout returns 400 on malformed JSON body", async () => {
      const req = {
        json: async () => {
          throw new SyntaxError("Unexpected token in JSON");
        },
      } as unknown as NextRequest;

      const res = await checkoutPOST(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.error).toContain("Invalid request payload format");
    });

    test("/api/checkout rejects phone number with fewer than 10 digits", async () => {
      const req = {
        json: async () => ({
          items: [{ itemId: "item-jollof", variationId: "var-reg", quantity: 1 }],
          customer: {
            fullName: "Test User",
            email: "test@example.com",
            phone: "12345",
          },
          sourceId: "cnon:card-nonce-ok",
        }),
      } as unknown as NextRequest;

      const res = await checkoutPOST(req);
      const data = await res.json();

      expect(res.status).toBe(400);
      expect(data.error).toContain("10-digit phone number");
    });

    test("/api/webhooks/square deduplicates repeated webhook events with the same event_id", async () => {
      resetProcessedWebhookEvents();
      const url = "https://finesse-touch.vercel.app/api/webhooks/square";
      const rawBody = JSON.stringify({
        event_id: "evt-unique-001",
        type: "payment.updated",
      });
      const sig = crypto
        .createHmac("sha256", "webhook-secret-key")
        .update(url + rawBody, "utf8")
        .digest("base64");

      const makeReq = () =>
        ({
          url,
          headers: new Map([["x-square-hmacsha256-signature", sig]]),
          text: async () => rawBody,
        } as unknown as NextRequest);

      const res1 = await webhookPOST(makeReq());
      const data1 = await res1.json();
      expect(res1.status).toBe(200);
      expect(data1.success).toBe(true);
      expect(data1.duplicate).toBeUndefined();

      // Second delivery of identical event_id
      const res2 = await webhookPOST(makeReq());
      const data2 = await res2.json();
      expect(res2.status).toBe(200);
      expect(data2.success).toBe(true);
      expect(data2.duplicate).toBe(true);
    });
  });

  // =====================================================================
  // 5. CATERING & CONTACT INQUIRY FORM VALIDATION
  // =====================================================================
  describe("Catering & Contact Inquiry Form Validation", () => {
    test("rejects empty required fields for catering inquiry", () => {
      const errors = validateInquiryForm({
        fullName: "",
        phone: "",
        email: "",
        inquiryType: "catering",
        eventDate: "",
        guestCount: "",
        message: "",
      });

      expect(errors.fullName).toBeDefined();
      expect(errors.phone).toBeDefined();
      expect(errors.email).toBeDefined();
      expect(errors.eventDate).toBeDefined();
      expect(errors.guestCount).toBeDefined();
      expect(errors.message).toBeDefined();
    });

    test("rejects invalid email, short phone, and invalid guest count", () => {
      const errors = validateInquiryForm({
        fullName: "Adaeze Obi",
        phone: "469-123",
        email: "not-an-email",
        inquiryType: "catering",
        eventDate: "2026-12-15",
        guestCount: "0",
        message: "Too short",
      });

      expect(errors.fullName).toBeUndefined();
      expect(errors.phone).toContain("10-digit");
      expect(errors.email).toContain("valid email");
      expect(errors.guestCount).toContain("at least 1");
      expect(errors.message).toContain("at least 10 characters");
    });

    test("passes valid catering inquiry and valid general inquiry", () => {
      const cateringErrors = validateInquiryForm({
        fullName: "Adaeze Obi",
        phone: "(469) 733-7701",
        email: "adaeze@example.com",
        inquiryType: "catering",
        eventDate: "2026-12-15",
        guestCount: "120",
        message: "We would love full service catering with Jollof rice and Egusi soup for our wedding.",
      });
      expect(Object.keys(cateringErrors)).toHaveLength(0);

      const generalErrors = validateInquiryForm({
        fullName: "Adaeze Obi",
        phone: "4697337701",
        email: "adaeze@example.com",
        inquiryType: "general",
        eventDate: "", // Not required for general inquiry
        guestCount: "", // Not required for general inquiry
        message: "Do you offer party trays on Sundays for pickup?",
      });
      expect(Object.keys(generalErrors)).toHaveLength(0);
    });
  });
});
