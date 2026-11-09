/**
 * Tests for SquareService catalog normalization, pagination, and error handling.
 *
 * We test the normalization logic directly by mocking global fetch.
 * No real Square API calls are made.
 */

// Silence console.error in tests (we test error paths intentionally)
beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterAll(() => {
  jest.restoreAllMocks();
});

// ---------------------------------------------------------------------------
// Helpers to build mock Square API responses
// ---------------------------------------------------------------------------

interface MockMoney {
  amount: number;
  currency: string;
}

interface MockVariation {
  id: string;
  name: string;
  price?: MockMoney;
  locationOverrides?: Array<{ location_id: string; sold_out: boolean }>;
}

interface MockItem {
  id: string;
  name: string;
  description?: string;
  categoryId?: string;
  imageIds?: string[];
  variations?: MockVariation[];
}

interface MockCategory {
  id: string;
  name: string;
  ordinal?: number;
}

interface MockImage {
  id: string;
  url: string;
}

function buildVariation(v: MockVariation) {
  return {
    id: v.id,
    type: "ITEM_VARIATION",
    item_variation_data: {
      name: v.name,
      price_money: v.price
        ? { amount: v.price.amount, currency: v.price.currency }
        : null,
      location_overrides: v.locationOverrides
        ? v.locationOverrides.map((o) => ({
            location_id: o.location_id,
            sold_out: o.sold_out,
          }))
        : null,
    },
  };
}

function buildItem(item: MockItem) {
  return {
    id: item.id,
    type: "ITEM",
    item_data: {
      name: item.name,
      description: item.description ?? null,
      category_id: item.categoryId ?? null,
      image_ids: item.imageIds ?? null,
      variations: (item.variations ?? [{ id: `${item.id}-var`, name: "Regular", price: { amount: 1500, currency: "USD" } }]).map(buildVariation),
    },
  };
}

function buildCategory(cat: MockCategory) {
  return {
    id: cat.id,
    type: "CATEGORY",
    category_data: {
      name: cat.name,
      ordinal: cat.ordinal ?? 0,
    },
  };
}

function buildImage(img: MockImage) {
  return {
    id: img.id,
    type: "IMAGE",
    image_data: { url: img.url },
  };
}

function buildSquareResponse(
  objects: object[],
  relatedObjects: object[] = [],
  cursor?: string
) {
  return {
    objects,
    related_objects: relatedObjects,
    cursor: cursor ?? null,
  };
}

// ---------------------------------------------------------------------------
// Mock fetch helper
// ---------------------------------------------------------------------------

function mockFetchResponse(body: object, status = 200) {
  (global.fetch as jest.Mock).mockResolvedValueOnce({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
    text: async () => JSON.stringify(body),
  });
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("SquareService.getCatalog", () => {
  const mockConfig = {
    applicationId: "app-id",
    accessToken: "test-token",
    locationId: "loc-123",
    environment: "sandbox" as const,
  };

  beforeEach(() => {
    global.fetch = jest.fn();
  });

  // TEST 1: Basic item normalization
  test("normalizes a basic item with a single variation", async () => {
    mockFetchResponse(
      buildSquareResponse([
        buildItem({
          id: "item-1",
          name: "Jollof Rice",
          description: "Classic smoky Nigerian jollof.",
          variations: [{ id: "var-1", name: "Regular", price: { amount: 1500, currency: "USD" } }],
        }),
      ])
    );

    // Dynamically import after mock is set up
    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items).toHaveLength(1);
    const item = result.items[0];
    expect(item.name).toBe("Jollof Rice");
    expect(item.description).toBe("Classic smoky Nigerian jollof.");
    expect(item.priceAmount).toBe(1500);
    expect(item.currency).toBe("USD");
    expect(item.variations).toHaveLength(1);
    expect(item.variations[0].name).toBe("Regular");
  });

  // TEST 2: Multiple variations with correct prices per variation
  test("normalizes multiple variations with correct prices each", async () => {
    mockFetchResponse(
      buildSquareResponse([
        buildItem({
          id: "item-2",
          name: "Egusi Soup",
          variations: [
            { id: "var-small", name: "Small", price: { amount: 1200, currency: "USD" } },
            { id: "var-large", name: "Large", price: { amount: 2200, currency: "USD" } },
          ],
        }),
      ])
    );

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items[0].variations).toHaveLength(2);
    expect(result.items[0].variations[0]).toMatchObject({ name: "Small", priceAmount: 1200 });
    expect(result.items[0].variations[1]).toMatchObject({ name: "Large", priceAmount: 2200 });
    // priceAmount is the first variation
    expect(result.items[0].priceAmount).toBe(1200);
  });

  // TEST 3: Missing description does not crash
  test("handles missing description gracefully", async () => {
    mockFetchResponse(
      buildSquareResponse([
        buildItem({ id: "item-3", name: "Fried Plantain" /* no description */ }),
      ])
    );

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items[0].description).toBeUndefined();
    expect(result.items[0].name).toBe("Fried Plantain");
  });

  // TEST 4: Missing image does not crash
  test("handles missing image gracefully", async () => {
    mockFetchResponse(
      buildSquareResponse([
        buildItem({ id: "item-4", name: "Ofe Onugbu" /* no imageIds */ }),
      ])
    );

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items[0].imageUrl).toBeUndefined();
  });

  // TEST 5: Missing/zero price → 0 cents fallback
  test("falls back to 0 cents when price is missing", async () => {
    mockFetchResponse(
      buildSquareResponse([
        buildItem({
          id: "item-5",
          name: "Special Combo",
          variations: [{ id: "var-1", name: "Regular" /* no price */ }],
        }),
      ])
    );

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items[0].priceAmount).toBe(0);
  });

  // TEST 6: Category association
  test("associates items with their categories", async () => {
    const category = buildCategory({ id: "cat-1", name: "Rice Dishes", ordinal: 1 });
    const item = buildItem({ id: "item-6", name: "Native Rice", categoryId: "cat-1" });

    mockFetchResponse(
      buildSquareResponse([item], [category])
    );

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items[0].categoryId).toBe("cat-1");
    expect(result.items[0].categoryName).toBe("Rice Dishes");
    expect(result.categories).toHaveLength(1);
    expect(result.categories[0].name).toBe("Rice Dishes");
  });

  // TEST 7: Empty catalog → empty arrays returned
  test("returns empty arrays for an empty catalog", async () => {
    mockFetchResponse(buildSquareResponse([]));

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items).toHaveLength(0);
    expect(result.categories).toHaveLength(0);
  });

  // TEST 8: Paginated response — all items from both pages are returned
  test("collects all items across paginated responses", async () => {
    // Page 1
    mockFetchResponse(
      buildSquareResponse(
        [buildItem({ id: "item-p1", name: "Page 1 Item" })],
        [],
        "cursor-abc"
      )
    );
    // Page 2 (no more cursor)
    mockFetchResponse(
      buildSquareResponse([buildItem({ id: "item-p2", name: "Page 2 Item" })])
    );

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items).toHaveLength(2);
    expect(result.items.map((i) => i.name)).toEqual(
      expect.arrayContaining(["Page 1 Item", "Page 2 Item"])
    );
    // fetch should have been called twice
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  // TEST 9: Missing credentials → isSquareConfigured returns false
  test("isSquareConfigured returns false when env vars are absent", async () => {
    const savedAppId = process.env.SQUARE_APPLICATION_ID;
    const savedToken = process.env.SQUARE_ACCESS_TOKEN;
    const savedLoc = process.env.SQUARE_LOCATION_ID;
    delete process.env.SQUARE_APPLICATION_ID;
    delete process.env.SQUARE_ACCESS_TOKEN;
    delete process.env.SQUARE_LOCATION_ID;

    const { isSquareConfigured } = await import("../square");
    expect(isSquareConfigured()).toBe(false);

    // Restore
    if (savedAppId) process.env.SQUARE_APPLICATION_ID = savedAppId;
    if (savedToken) process.env.SQUARE_ACCESS_TOKEN = savedToken;
    if (savedLoc) process.env.SQUARE_LOCATION_ID = savedLoc;
  });

  // TEST 9b: isSquareConfigured returns true when all vars present
  test("isSquareConfigured returns true when all env vars are present", async () => {
    process.env.SQUARE_APPLICATION_ID = "app-123";
    process.env.SQUARE_ACCESS_TOKEN = "tok-abc";
    process.env.SQUARE_LOCATION_ID = "loc-xyz";

    const { isSquareConfigured } = await import("../square");
    expect(isSquareConfigured()).toBe(true);

    delete process.env.SQUARE_APPLICATION_ID;
    delete process.env.SQUARE_ACCESS_TOKEN;
    delete process.env.SQUARE_LOCATION_ID;
  });

  // TEST 10: Square API failure → error state returned, no raw error exposed
  test("handles Square API failure gracefully", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: async () => "Internal Server Error",
    });

    const { SquareService } = await import("../square");

    await expect(
      SquareService.getCatalog(mockConfig)
    ).rejects.toThrow("Square API returned 500");
  });

  // TEST 11: Access token is NOT included in the normalized output
  test("normalized catalog data does not include the access token", async () => {
    mockFetchResponse(
      buildSquareResponse([
        buildItem({ id: "item-11", name: "Ofada Rice" }),
      ])
    );

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    const serialized = JSON.stringify(result);
    expect(serialized).not.toContain("test-token");
    expect(serialized).not.toContain("accessToken");
    expect(serialized).not.toContain("app-id");
  });

  // TEST 12: Image is resolved from related_objects
  test("resolves image URL from related_objects", async () => {
    const image = buildImage({ id: "img-1", url: "https://cdn.example.com/jollof.jpg" });
    const item = buildItem({
      id: "item-12",
      name: "Jollof Rice Special",
      imageIds: ["img-1"],
    });

    mockFetchResponse(buildSquareResponse([item], [image]));

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items[0].imageUrl).toBe("https://cdn.example.com/jollof.jpg");
  });

  // TEST 13: Location-sold-out variation is excluded
  test("excludes variations that are sold out at the configured location", async () => {
    mockFetchResponse(
      buildSquareResponse([
        buildItem({
          id: "item-13",
          name: "Grilled Fish",
          variations: [
            {
              id: "var-available",
              name: "Regular",
              price: { amount: 2500, currency: "USD" },
              locationOverrides: [{ location_id: "loc-123", sold_out: false }],
            },
            {
              id: "var-soldout",
              name: "Large",
              price: { amount: 3500, currency: "USD" },
              locationOverrides: [{ location_id: "loc-123", sold_out: true }],
            },
          ],
        }),
      ])
    );

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items[0].variations).toHaveLength(1);
    expect(result.items[0].variations[0].name).toBe("Regular");
  });
  // TEST 14: Modifier lists normalization
  test("normalizes MODIFIER_LIST objects and links them to items", async () => {
    const modifierList = {
      id: "modlist-swallow",
      type: "MODIFIER_LIST",
      modifier_list_data: {
        name: "Swallow Of Choice",
        selection_type: "SINGLE",
        modifiers: [
          {
            id: "mod-poundo",
            type: "MODIFIER",
            modifier_data: {
              name: "Poundo / Fufu",
              price_money: { amount: 0, currency: "USD" },
              on_by_default: true,
            },
          },
          {
            id: "mod-eba",
            type: "MODIFIER",
            modifier_data: {
              name: "Eba",
              price_money: { amount: 0, currency: "USD" },
            },
          },
        ],
      },
    };

    const item = {
      id: "item-soup",
      type: "ITEM",
      item_data: {
        name: "Egusi Soup",
        variations: [
          {
            id: "var-soup",
            type: "ITEM_VARIATION",
            item_variation_data: {
              name: "Regular",
              price_money: { amount: 2000, currency: "USD" },
            },
          },
        ],
        modifier_list_info: [
          {
            modifier_list_id: "modlist-swallow",
            enabled: true,
            min_selected_modifiers: 1,
            max_selected_modifiers: 1,
          },
        ],
      },
    };

    mockFetchResponse({
      objects: [item, modifierList],
    });

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items).toHaveLength(1);
    const egusi = result.items[0];
    expect(egusi.modifierLists).toBeDefined();
    expect(egusi.modifierLists).toHaveLength(1);
    expect(egusi.modifierLists![0].name).toBe("Swallow Of Choice");
    expect(egusi.modifierLists![0].selectionType).toBe("SINGLE");
    expect(egusi.modifierLists![0].modifiers).toHaveLength(2);
    expect(egusi.modifierLists![0].modifiers[0].name).toBe("Poundo / Fufu");
  });

  // TEST 15: Curated Square meal images exist on disk and resolve for all live catalog IDs
  test("resolves curated high-resolution watermark-free images for all live Square catalog IDs", async () => {
    const fs = await import("node:fs");
    const path = await import("node:path");
    const { CURATED_SQUARE_MEAL_IMAGES, resolveCatalogItemImage } = await import("@/lib/meal-images");

    const catalogIds = Object.keys(CURATED_SQUARE_MEAL_IMAGES);
    expect(catalogIds.length).toBeGreaterThanOrEqual(57);

    for (const [itemId, imagePath] of Object.entries(CURATED_SQUARE_MEAL_IMAGES)) {
      expect(imagePath).toMatch(/^\/images\/meals\/[a-z0-9-]+\.jpg$/);
      expect(resolveCatalogItemImage(itemId, "https://legacy.watermarked.url/img.jpg")).toBe(imagePath);

      const diskPath = path.join(process.cwd(), "public", imagePath);
      expect(fs.existsSync(diskPath)).toBe(true);
      const stat = fs.statSync(diskPath);
      expect(stat.size).toBeGreaterThan(20000);
    }
  });

  // TEST 16: Excludes Ponmo, Abacha, Nkwobi, and Zobo items and modifiers
  test("excludes Ponmo, Abacha, Nkwobi, and Zobo from normalized catalog items and modifier lists", async () => {
    const modList = {
      id: "modlist-protein",
      type: "MODIFIER_LIST",
      modifier_list_data: {
        name: "Protein Of Choice",
        selection_type: "MULTIPLE",
        modifiers: [
          {
            id: "mod-ponmo",
            type: "MODIFIER",
            modifier_data: { name: "Peppered Ponmo", price_money: { amount: 1499, currency: "USD" } },
          },
          {
            id: "mod-beef",
            type: "MODIFIER",
            modifier_data: { name: "Peppered Beef (Bite Sizes)", price_money: { amount: 1000, currency: "USD" } },
          },
        ],
      },
    };

    const allowedItem = {
      ...buildItem({ id: "item-egusi", name: "Egusi Soup" }),
      item_data: {
        ...buildItem({ id: "item-egusi", name: "Egusi Soup" }).item_data,
        modifier_list_info: [{ modifier_list_id: "modlist-protein", enabled: true }],
      },
    };
    const forbiddenItems = [
      buildItem({ id: "item-ponmo", name: "Peppered Ponmo" }),
      buildItem({ id: "item-abacha", name: "Abacha with Fish & Ponmo" }),
      buildItem({ id: "item-nkwobi", name: "Nkwobi & Ugba" }),
      buildItem({ id: "item-zobo", name: "Zobo Drink" }),
    ];

    mockFetchResponse(buildSquareResponse([allowedItem, ...forbiddenItems], [modList]));

    const { SquareService } = await import("../square");
    const result = await SquareService.getCatalog(mockConfig);

    expect(result.items).toHaveLength(1);
    expect(result.items[0].name).toBe("Egusi Soup");
    expect(result.items[0].modifierLists?.[0].modifiers).toHaveLength(1);
    expect(result.items[0].modifierLists?.[0].modifiers[0].name).toBe("Peppered Beef (Bite Sizes)");
  });
});
