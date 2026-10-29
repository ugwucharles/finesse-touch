import crypto from "node:crypto";
import {
  SquareService,
  verifySquareWebhookSignature,
} from "../square";
import type { SquareConfig, MenuCatalogData } from "@/types";

describe("Checkout Security & Payment Verification", () => {
  const mockConfig: SquareConfig = {
    applicationId: "test-app-id",
    accessToken: "test-access-token",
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

  beforeEach(() => {
    jest.spyOn(SquareService, "getCatalog").mockResolvedValue(mockCatalog);
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  // TEST 1: Rejects empty cart
  test("validateAndPriceCart rejects empty cart", async () => {
    await expect(SquareService.validateAndPriceCart([], mockConfig)).rejects.toThrow(
      "Your cart is empty."
    );
  });

  // TEST 2: Rejects invalid/discontinued item
  test("validateAndPriceCart rejects non-existent catalog item", async () => {
    await expect(
      SquareService.validateAndPriceCart(
        [{ itemId: "nonexistent", variationId: "var-reg", quantity: 1 }],
        mockConfig
      )
    ).rejects.toThrow("is no longer available");
  });

  // TEST 3: Rejects invalid variation
  test("validateAndPriceCart rejects non-existent variation", async () => {
    await expect(
      SquareService.validateAndPriceCart(
        [{ itemId: "item-jollof", variationId: "nonexistent-var", quantity: 1 }],
        mockConfig
      )
    ).rejects.toThrow("is no longer available");
  });

  // TEST 4: Authoritative price enforcement
  test("validateAndPriceCart assigns authoritative price from catalog in integer cents", async () => {
    const result = await SquareService.validateAndPriceCart(
      [
        { itemId: "item-jollof", variationId: "var-reg", quantity: 2 },
        { itemId: "item-jollof", variationId: "var-large", quantity: 1 },
      ],
      mockConfig
    );

    expect(result.items).toHaveLength(2);
    expect(result.items[0].unitPriceAmount).toBe(1500);
    expect(result.items[0].totalPriceAmount).toBe(3000);
    expect(result.items[1].unitPriceAmount).toBe(2200);
    expect(result.items[1].totalPriceAmount).toBe(2200);
    expect(result.totalAmount).toBe(5200); // $52.00
  });

  // TEST 5: Payment verification rejects location mismatch
  test("verifyOrderPayment rejects order from different location", async () => {
    jest.spyOn(SquareService, "retrieveOrder").mockResolvedValue({
      order: {
        id: "sq-order-foreign",
        location_id: "wrong-location-id",
        state: "COMPLETED",
      },
    });

    await expect(
      SquareService.verifyOrderPayment("sq-order-foreign", mockConfig)
    ).rejects.toThrow("Order location does not match restaurant storefront.");
  });

  // TEST 6: Payment verification confirms completed payment
  test("verifyOrderPayment authoritatively verifies completed payment with tenders", async () => {
    jest.spyOn(SquareService, "retrieveOrder").mockResolvedValue({
      order: {
        id: "sq-order-123",
        location_id: "loc-dallas-107",
        reference_id: "FT-ORDER-TEST",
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
        tenders: [
          {
            id: "tender-1",
            type: "CARD",
            payment_id: "pay-12345",
            amount_money: { amount: 3000, currency: "USD" },
          },
        ],
      },
    });

    jest.spyOn(SquareService, "retrievePayment").mockResolvedValue({
      payment: {
        id: "pay-12345",
        status: "COMPLETED",
        amount_money: { amount: 3000, currency: "USD" },
      },
    });

    const verified = await SquareService.verifyOrderPayment("sq-order-123", mockConfig);

    expect(verified.paymentStatus).toBe("COMPLETED");
    expect(verified.referenceId).toBe("FT-ORDER-TEST");
    expect(verified.customer.fullName).toBe("Amara Okafor");
    expect(verified.customer.notes).toBe("Extra pepper sauce");
    expect(verified.items).toHaveLength(1);
    expect(verified.totalAmount).toBe(3000);
  });

  // TEST 7: Webhook HMAC-SHA256 signature verification
  describe("verifySquareWebhookSignature", () => {
    const rawBody = JSON.stringify({ type: "payment.updated", event_id: "evt_123" });
    const notificationUrl = "https://finesse-touch.vercel.app/api/webhooks/square";
    const signatureKey = "test-webhook-secret-key-12345";

    const payload = notificationUrl + rawBody;
    const validSignature = crypto
      .createHmac("sha256", signatureKey)
      .update(payload, "utf8")
      .digest("base64");

    test("passes when signature, body, url, and key match", () => {
      const isValid = verifySquareWebhookSignature({
        rawBody,
        signatureHeader: validSignature,
        signatureKey,
        notificationUrl,
      });
      expect(isValid).toBe(true);
    });

    test("fails when raw body is tampered", () => {
      const tamperedBody = JSON.stringify({ type: "payment.updated", event_id: "evt_TAMPERED" });
      const isValid = verifySquareWebhookSignature({
        rawBody: tamperedBody,
        signatureHeader: validSignature,
        signatureKey,
        notificationUrl,
      });
      expect(isValid).toBe(false);
    });

    test("fails when wrong signature key is used", () => {
      const isValid = verifySquareWebhookSignature({
        rawBody,
        signatureHeader: validSignature,
        signatureKey: "wrong-signature-key",
        notificationUrl,
      });
      expect(isValid).toBe(false);
    });

    test("fails when required fields are missing", () => {
      expect(
        verifySquareWebhookSignature({
          rawBody: "",
          signatureHeader: validSignature,
          signatureKey,
          notificationUrl,
        })
      ).toBe(false);
    });
  });
});
