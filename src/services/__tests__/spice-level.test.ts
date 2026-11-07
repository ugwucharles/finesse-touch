import { SquareService } from "../square";
import { DEMO_MENU_ITEMS } from "@/data/demoMeals";
import type { SquareCatalogObject, SquareConfig, ValidatedCart, CustomerDetails } from "@/types";

describe("Spice Level Configuration & Order Submission", () => {
  const mockConfig: SquareConfig = {
    accessToken: "mock-token",
    locationId: "mock-location",
    environment: "sandbox",
  };

  const spiceList: SquareCatalogObject = {
    type: "MODIFIER_LIST",
    id: "FDMEC6J4YZYSMLXO7AZD2IZU",
    modifier_list_data: {
      name: "Spice Level",
      selection_type: "SINGLE",
      modifiers: [
        {
          id: "mod-mild",
          type: "MODIFIER",
          modifier_data: {
            name: "Mild",
            price_money: { amount: 0, currency: "USD" },
            on_by_default: false,
          },
        },
        {
          id: "mod-spicy",
          type: "MODIFIER",
          modifier_data: {
            name: "Spicy",
            price_money: { amount: 0, currency: "USD" },
            on_by_default: false,
          },
        },
      ],
    },
  };

  const rawEgusi: SquareCatalogObject = {
    type: "ITEM",
    id: "item-egusi",
    item_data: {
      name: "Egusi Soup",
      variations: [
        {
          type: "ITEM_VARIATION",
          id: "var-egusi-1",
          item_variation_data: {
            name: "Regular",
            price_money: { amount: 2000, currency: "USD" },
          },
        },
      ],
      modifier_list_info: [
        {
          modifier_list_id: "FDMEC6J4YZYSMLXO7AZD2IZU",
          enabled: true,
        },
      ],
    },
  };

  const rawAyamase: SquareCatalogObject = {
    type: "ITEM",
    id: "item-ayamase",
    item_data: {
      name: "Ayamase Sauce",
      variations: [
        {
          type: "ITEM_VARIATION",
          id: "var-ayamase-1",
          item_variation_data: {
            name: "1 Tray",
            price_money: { amount: 30000, currency: "USD" },
          },
        },
      ],
      modifier_list_info: [
        {
          modifier_list_id: "FDMEC6J4YZYSMLXO7AZD2IZU",
          enabled: true,
        },
      ],
    },
  };

  const rawOfada: SquareCatalogObject = {
    type: "ITEM",
    id: "item-ofada",
    item_data: {
      name: "Authentic Ofada Sauce with White Rice",
      variations: [
        {
          type: "ITEM_VARIATION",
          id: "var-ofada-1",
          item_variation_data: {
            name: "Regular",
            price_money: { amount: 2500, currency: "USD" },
          },
        },
      ],
      modifier_list_info: [
        {
          modifier_list_id: "FDMEC6J4YZYSMLXO7AZD2IZU",
          enabled: true,
        },
      ],
    },
  };

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("Catalog Spice Level Filtering", () => {
    test("Ayamase and Ofada exclude Spice Level modifier lists, while other meals include it", async () => {
      jest.spyOn(global, "fetch").mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          objects: [rawEgusi, rawAyamase, rawOfada, spiceList],
        }),
        text: async () => JSON.stringify({ objects: [rawEgusi, rawAyamase, rawOfada, spiceList] }),
      } as Response);

      const catalog = await SquareService.getCatalog(mockConfig);

      const egusi = catalog.items.find((i) => i.id === "item-egusi");
      expect(egusi?.modifierLists).toBeDefined();
      expect(egusi?.modifierLists?.some((m) => /spice\s*level/i.test(m.name))).toBe(true);

      const ayamase = catalog.items.find((i) => i.id === "item-ayamase");
      expect(ayamase?.modifierLists?.some((m) => /spice\s*level/i.test(m.name)) || false).toBe(false);

      const ofada = catalog.items.find((i) => i.id === "item-ofada");
      expect(ofada?.modifierLists?.some((m) => /spice\s*level/i.test(m.name)) || false).toBe(false);
    });

    test("Demo meal Native Ofada Rice does not contain spice level modifier list", () => {
      const demoOfada = DEMO_MENU_ITEMS.find((m) => m.id === "ft-menu-ofada");
      expect(demoOfada).toBeDefined();
      expect(demoOfada?.modifierLists?.some((m) => /spice\s*level/i.test(m.name)) || false).toBe(false);
    });

    test("Client-side activeModifierLists filtering logic safely strips spice level from Ayamase & Ofada items", () => {
      const testItem = {
        name: "Authentic Ofada Sauce with White Rice & Sweet Plantain with Boiled Egg.",
        modifierLists: [
          {
            id: "mod-spice",
            name: "Spice Level",
            selectionType: "SINGLE" as const,
            modifiers: [{ id: "m1", name: "Medium", priceAmount: 0, currency: "USD", onByDefault: false }],
          },
          {
            id: "mod-protein",
            name: "Protein of Choice",
            selectionType: "SINGLE" as const,
            modifiers: [{ id: "p1", name: "Beef", priceAmount: 1000, currency: "USD", onByDefault: true }],
          },
        ],
      };

      const isAyamaseOrOfada = /\b(ayamase|ofada)\b/i.test(testItem.name);
      const filtered = testItem.modifierLists.filter((l) => !(isAyamaseOrOfada && /spice\s*level/i.test(l.name)));

      expect(filtered).toHaveLength(1);
      expect(filtered[0].name).toBe("Protein of Choice");
    });
  });

  describe("Order Submission with Spice Level", () => {
    test("sends spice level modifier ID, name, line item note, and fulfillment note to Square", async () => {
      const mockCart: ValidatedCart = {
        items: [
          {
            itemId: "item-egusi",
            variationId: "var-egusi-1",
            name: "Egusi Soup",
            variationName: "Regular",
            quantity: 1,
            unitPriceAmount: 2000,
            basePriceAmount: 2000,
            totalPriceAmount: 2000,
            modifiers: [
              {
                id: "A6AYFJDDB2MLYA3J4WVGMCYJ", // Medium
                name: "Medium",
                priceAmount: 0,
              },
            ],
          },
        ],
        subtotalAmount: 2000,
        taxAmount: 165,
        totalAmount: 2165,
        currency: "USD",
      };

      const mockCustomer: CustomerDetails = {
        fullName: "Tunde Adebayo",
        email: "tunde@example.com",
        phone: "+14697337701",
        notes: "Please pack extra napkins",
      };

      let capturedBody: any;
      jest.spyOn(global, "fetch").mockImplementationOnce(async (_url, opts) => {
        capturedBody = JSON.parse(opts?.body as string);
        return {
          ok: true,
          json: async () => ({
            order: {
              id: "sq-order-spice-test",
              line_items: capturedBody.order.line_items,
            },
          }),
          text: async () => JSON.stringify({ order: { id: "sq-order-spice-test" } }),
        } as Response;
      });

      const res = await SquareService.createOrder(
        {
          cart: mockCart,
          customer: mockCustomer,
          idempotencyKey: "test-idemp-key",
          referenceId: "FT-SPICE123",
        },
        mockConfig
      );

      expect(res.order?.id).toBe("sq-order-spice-test");

      // Verify Square Order line items
      const lineItem = capturedBody.order.line_items[0];
      expect(lineItem.name).toBe("Egusi Soup");
      expect(lineItem.modifiers).toEqual([
        {
          catalog_object_id: "A6AYFJDDB2MLYA3J4WVGMCYJ",
          name: "Medium",
          base_price_money: { amount: 0, currency: "USD" },
        },
      ]);
      expect(lineItem.note).toBe("Customizations: Medium");

      // Verify Square Order fulfillment pickup notes
      const pickupNote = capturedBody.order.fulfillments[0].pickup_details.note;
      expect(pickupNote).toContain("Please pack extra napkins");
      expect(pickupNote).toContain("1x Egusi Soup: Medium");
    });
  });
});
