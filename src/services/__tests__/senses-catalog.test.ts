import {
  getSensesSquareConfig,
  isSensesSquareConfigured,
  getSensesFeaturedMeals,
  type SensesSquareConfig,
} from "../sensesCatalog";
import { SquareService } from "../square";
import type { SquareConfig } from "@/types";

describe("Phase 7 — 5 Senses Temporary Square Catalog Integration", () => {
  const originalEnv = process.env;

  const mockSensesConfig: SensesSquareConfig = {
    accessToken: "senses-test-access-token",
    locationId: "loc-senses-dallas",
    environment: "sandbox",
  };

  const mockFinesseConfig: SquareConfig = {
    applicationId: "finesse-app-id",
    accessToken: "finesse-test-access-token",
    locationId: "loc-finesse-107",
    environment: "sandbox",
  };

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
    global.fetch = jest.fn();
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  // =========================================================================
  // 1. Configuration Isolation Tests
  // =========================================================================

  describe("Credentials & Configuration Isolation", () => {
    test("isSensesSquareConfigured returns false when env vars are absent", () => {
      delete process.env.SENSES_SQUARE_ACCESS_TOKEN;
      delete process.env.SENSES_SQUARE_LOCATION_ID;

      expect(isSensesSquareConfigured()).toBe(false);
      expect(getSensesSquareConfig()).toBeNull();
    });

    test("isSensesSquareConfigured returns true when env vars are present", () => {
      process.env.SENSES_SQUARE_ACCESS_TOKEN = "test-token";
      process.env.SENSES_SQUARE_LOCATION_ID = "loc-test";

      expect(isSensesSquareConfigured()).toBe(true);
      expect(getSensesSquareConfig()?.accessToken).toBe("test-token");
      expect(getSensesSquareConfig()?.locationId).toBe("loc-test");
    });

    test("5 Senses credentials are completely separate from Finesse Touch credentials", () => {
      process.env.SQUARE_ACCESS_TOKEN = "finesse-token-only";
      process.env.SQUARE_LOCATION_ID = "loc-finesse";
      delete process.env.SENSES_SQUARE_ACCESS_TOKEN;
      delete process.env.SENSES_SQUARE_LOCATION_ID;

      // 5 Senses must NOT fall back to Finesse Touch credentials
      expect(isSensesSquareConfigured()).toBe(false);
      expect(getSensesSquareConfig()).toBeNull();
    });
  });

  // =========================================================================
  // 2. Catalog Retrieval & Normalization Tests
  // =========================================================================

  describe("getSensesFeaturedMeals", () => {
    test("returns not_configured status gracefully when credentials are unset", async () => {
      delete process.env.SENSES_SQUARE_ACCESS_TOKEN;
      delete process.env.SENSES_SQUARE_LOCATION_ID;

      const result = await getSensesFeaturedMeals(10);
      expect(result.status).toBe("not_configured");
      expect(result.items).toHaveLength(0);
    });

    test("retrieves and parses 10 meals with categories, images, and prices", async () => {
      // Mock Square catalog response with 12 items to test limit 10
      const mockItems = Array.from({ length: 12 }, (_, i) => ({
        type: "ITEM",
        id: `senses-item-${i + 1}`,
        present_at_all_locations: true,
        item_data: {
          name: `Nigerian Dish ${i + 1}`,
          description: `Delicious traditional dish number ${i + 1}`,
          category_id: "cat-soups",
          image_ids: [`img-${i + 1}`],
          variations: [
            {
              id: `var-${i + 1}`,
              item_variation_data: {
                name: "Standard",
                price_money: { amount: 1800 + i * 100, currency: "USD" },
              },
            },
          ],
        },
      }));

      const mockRelated = [
        {
          type: "CATEGORY",
          id: "cat-soups",
          category_data: { name: "Native Soups" },
        },
        ...Array.from({ length: 12 }, (_, i) => ({
          type: "IMAGE",
          id: `img-${i + 1}`,
          image_data: { url: `https://items.squarecdn.com/dish-${i + 1}.jpg` },
        })),
      ];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          objects: mockItems,
          related_objects: mockRelated,
        }),
      });

      const result = await getSensesFeaturedMeals(10, mockSensesConfig);

      expect(result.status).toBe("ok");
      // Exactly capped at 10 meals
      expect(result.items).toHaveLength(10);

      // Verify meal 1
      const meal1 = result.items[0];
      expect(meal1.id).toBe("senses-item-1");
      expect(meal1.name).toBe("Nigerian Dish 1");
      expect(meal1.categoryName).toBe("Native Soups");
      expect(meal1.imageUrl).toBe("https://items.squarecdn.com/dish-1.jpg");
      expect(meal1.priceAmount).toBe(1800);
      expect(meal1.formattedPrice).toBe("$18.00");
      expect(meal1.isDisplayOnly).toBe(true);
    });

    test("filters out sold-out items", async () => {
      const mockItems = [
        {
          type: "ITEM",
          id: "item-available",
          present_at_all_locations: true,
          item_data: {
            name: "Egusi Soup",
            variations: [
              {
                id: "var-avail",
                item_variation_data: {
                  name: "Regular",
                  price_money: { amount: 2000, currency: "USD" },
                  location_overrides: [
                    { location_id: "loc-senses-dallas", sold_out: false },
                  ],
                },
              },
            ],
          },
        },
        {
          type: "ITEM",
          id: "item-sold-out",
          present_at_all_locations: true,
          item_data: {
            name: "Sold Out Soup",
            variations: [
              {
                id: "var-soldout",
                item_variation_data: {
                  name: "Regular",
                  price_money: { amount: 2000, currency: "USD" },
                  location_overrides: [
                    { location_id: "loc-senses-dallas", sold_out: true },
                  ],
                },
              },
            ],
          },
        },
      ];

      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ objects: mockItems }),
      });

      const result = await getSensesFeaturedMeals(10, mockSensesConfig);

      expect(result.status).toBe("ok");
      expect(result.items).toHaveLength(1);
      expect(result.items[0].id).toBe("item-available");
    });

    test("handles API error gracefully without throwing", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 401,
        text: async () => JSON.stringify({ errors: [{ detail: "Unauthorized" }] }),
      });

      const result = await getSensesFeaturedMeals(10, mockSensesConfig);
      expect(result.status).toBe("error");
      expect(result.items).toHaveLength(0);
    });

    test("handles network exception gracefully", async () => {
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error("Connection refused"));

      const result = await getSensesFeaturedMeals(10, mockSensesConfig);
      expect(result.status).toBe("error");
      expect(result.items).toHaveLength(0);
      expect(result.message).toContain("Connection refused");
    });
  });

  // =========================================================================
  // 3. Display-Only & Checkout Restriction Verification (Part C4)
  // =========================================================================

  describe("Display-Only Isolation & Checkout Protection", () => {
    test("every item returned has isDisplayOnly flag strictly set to true", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          objects: [
            {
              type: "ITEM",
              id: "senses-jollof",
              present_at_all_locations: true,
              item_data: {
                name: "5 Senses Jollof",
                variations: [
                  {
                    id: "var-1",
                    item_variation_data: {
                      name: "Full",
                      price_money: { amount: 1500, currency: "USD" },
                    },
                  },
                ],
              },
            },
          ],
        }),
      });

      const result = await getSensesFeaturedMeals(10, mockSensesConfig);
      expect(result.status).toBe("ok");
      expect(result.items[0].isDisplayOnly).toBe(true);
    });

    test("5 Senses item IDs cannot be validated or purchased through Finesse Touch checkout", async () => {
      // Mock Finesse Touch catalog containing only Finesse Touch items
      jest.spyOn(SquareService, "getCatalog").mockResolvedValueOnce({
        categories: [],
        items: [
          {
            id: "finesse-dish-01",
            name: "Finesse Jollof",
            priceAmount: 1500,
            currency: "USD",
            variations: [{ id: "finesse-var-01", name: "Regular", priceAmount: 1500, currency: "USD" }],
            isAvailable: true,
          },
        ],
        currency: "USD",
        fetchedAt: new Date().toISOString(),
      });

      // An attempt to pass a 5 Senses item ID to Finesse Touch checkout pricing must fail
      await expect(
        SquareService.validateAndPriceCart(
          [{ itemId: "senses-dish-external", variationId: "senses-var-external", quantity: 1 }],
          mockFinesseConfig
        )
      ).rejects.toThrow("is no longer available");
    });
  });
});
