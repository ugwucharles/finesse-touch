import type { CartItem, CartState } from "@/types";
import { cartReducer } from "@/context/CartContext";

describe("Cart Operations & Calculations", () => {
  const initialCart: CartState = {
    items: [],
    isOpen: false,
  };

  const sampleItem1: CartItem = {
    id: "item-1:var-regular",
    itemId: "item-1",
    variationId: "var-regular",
    name: "Jollof Rice",
    variationName: "Regular",
    unitPriceAmount: 1500, // $15.00
    currency: "USD",
    quantity: 1,
  };

  const sampleItem1Large: CartItem = {
    id: "item-1:var-large",
    itemId: "item-1",
    variationId: "var-large",
    name: "Jollof Rice",
    variationName: "Large",
    unitPriceAmount: 2500, // $25.00
    currency: "USD",
    quantity: 1,
  };

  test("adds a new item to an empty cart", () => {
    const nextState = cartReducer(initialCart, { type: "ADD_ITEM", payload: sampleItem1 });
    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0].id).toBe("item-1:var-regular");
    expect(nextState.items[0].quantity).toBe(1);
    expect(nextState.isOpen).toBe(true);
  });

  test("increments quantity when adding identical item and variation", () => {
    const stateWithOne = cartReducer(initialCart, { type: "ADD_ITEM", payload: sampleItem1 });
    const stateWithTwo = cartReducer(stateWithOne, { type: "ADD_ITEM", payload: sampleItem1 });

    expect(stateWithTwo.items).toHaveLength(1);
    expect(stateWithTwo.items[0].quantity).toBe(2);
  });

  test("keeps different variations as distinct line items", () => {
    const state1 = cartReducer(initialCart, { type: "ADD_ITEM", payload: sampleItem1 });
    const state2 = cartReducer(state1, { type: "ADD_ITEM", payload: sampleItem1Large });

    expect(state2.items).toHaveLength(2);
    expect(state2.items[0].variationName).toBe("Regular");
    expect(state2.items[1].variationName).toBe("Large");
  });

  test("updates item quantity and clamps to maximum 99", () => {
    const state1 = cartReducer(initialCart, { type: "ADD_ITEM", payload: sampleItem1 });
    const stateUpdated = cartReducer(state1, {
      type: "UPDATE_QUANTITY",
      payload: { id: "item-1:var-regular", quantity: 150 },
    });

    expect(stateUpdated.items[0].quantity).toBe(99);
  });

  test("removing an item by id", () => {
    const state1 = cartReducer(initialCart, { type: "ADD_ITEM", payload: sampleItem1 });
    const stateRemoved = cartReducer(state1, {
      type: "REMOVE_ITEM",
      payload: { id: "item-1:var-regular" },
    });

    expect(stateRemoved.items).toHaveLength(0);
  });

  test("updating quantity to zero removes the item", () => {
    const state1 = cartReducer(initialCart, { type: "ADD_ITEM", payload: sampleItem1 });
    const stateZero = cartReducer(state1, {
      type: "UPDATE_QUANTITY",
      payload: { id: "item-1:var-regular", quantity: 0 },
    });

    expect(stateZero.items).toHaveLength(0);
  });

  test("clearing the entire cart", () => {
    const state1 = cartReducer(initialCart, { type: "ADD_ITEM", payload: sampleItem1 });
    const state2 = cartReducer(state1, { type: "ADD_ITEM", payload: sampleItem1Large });
    const cleared = cartReducer(state2, { type: "CLEAR_CART" });

    expect(cleared.items).toHaveLength(0);
  });

  test("correctly calculates subtotal in integer cents", () => {
    const items: CartItem[] = [
      { ...sampleItem1, quantity: 2 }, // 2 * 1500 = 3000 ($30.00)
      { ...sampleItem1Large, quantity: 3 }, // 3 * 2500 = 7500 ($75.00)
    ];

    const subtotal = items.reduce((sum, item) => sum + item.unitPriceAmount * item.quantity, 0);
    expect(subtotal).toBe(10500); // $105.00
  });

  test("HYDRATE_CART restores items without opening drawer or duplicating entries", () => {
    const hydrated = cartReducer(initialCart, {
      type: "HYDRATE_CART",
      payload: [
        { ...sampleItem1, quantity: 2 },
        { ...sampleItem1, quantity: 3 }, // duplicate ID in storage should merge
        { ...sampleItem1Large, quantity: 120 }, // over 99 should clamp to 99
      ],
    });

    expect(hydrated.isOpen).toBe(false);
    expect(hydrated.items).toHaveLength(2);
    expect(hydrated.items[0].quantity).toBe(5);
    expect(hydrated.items[1].quantity).toBe(99);
  });

  test("HYDRATE_CART ignores malformed or invalid localStorage items", () => {
    const hydrated = cartReducer(initialCart, {
      type: "HYDRATE_CART",
      payload: [
        sampleItem1,
        { id: "bad-1", itemId: "x", variationId: "v", name: "Bad", unitPriceAmount: -100, quantity: 1 } as unknown as CartItem,
        { id: "bad-2", itemId: "x", variationId: "v", name: "Bad2", unitPriceAmount: 500, quantity: 0 } as unknown as CartItem,
        null as unknown as CartItem,
      ],
    });

    expect(hydrated.items).toHaveLength(1);
    expect(hydrated.items[0].id).toBe(sampleItem1.id);
  });

  test("preserves food description and category name in cart items and hydration", () => {
    const richItem: CartItem = {
      ...sampleItem1,
      description: "Smoky seasoned party jollof cooked in rich tomato stew.",
      categoryName: "Main Dishes",
      imageUrl: "https://items.squarecdn.com/jollof.jpg",
    };

    const state = cartReducer(initialCart, { type: "ADD_ITEM", payload: richItem });
    expect(state.items[0].description).toBe("Smoky seasoned party jollof cooked in rich tomato stew.");
    expect(state.items[0].categoryName).toBe("Main Dishes");
    expect(state.items[0].imageUrl).toBe("https://items.squarecdn.com/jollof.jpg");

    const hydrated = cartReducer(initialCart, {
      type: "HYDRATE_CART",
      payload: [richItem],
    });
    expect(hydrated.items[0].description).toBe("Smoky seasoned party jollof cooked in rich tomato stew.");
    expect(hydrated.items[0].categoryName).toBe("Main Dishes");
    expect(hydrated.items[0].imageUrl).toBe("https://items.squarecdn.com/jollof.jpg");
  });
});
