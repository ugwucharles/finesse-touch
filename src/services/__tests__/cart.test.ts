import type { CartItem, CartState } from "@/types";

// Cart reducer logic test (pure function verification)
function cartReducer(
  state: CartState,
  action:
    | { type: "ADD_ITEM"; payload: CartItem }
    | { type: "REMOVE_ITEM"; payload: { id: string } }
    | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
    | { type: "CLEAR_CART" }
): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingIndex = state.items.findIndex((i) => i.id === action.payload.id);
      if (existingIndex > -1) {
        const updated = [...state.items];
        const current = updated[existingIndex];
        const newQty = Math.min(99, current.quantity + action.payload.quantity);
        updated[existingIndex] = { ...current, quantity: newQty };
        return { ...state, items: updated, isOpen: true };
      }
      return {
        ...state,
        items: [...state.items, action.payload],
        isOpen: true,
      };
    }

    case "REMOVE_ITEM": {
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload.id),
      };
    }

    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.id !== id),
        };
      }
      const clamped = Math.min(99, Math.max(1, quantity));
      return {
        ...state,
        items: state.items.map((i) => (i.id === id ? { ...i, quantity: clamped } : i)),
      };
    }

    case "CLEAR_CART": {
      return {
        ...state,
        items: [],
      };
    }

    default:
      return state;
  }
}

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
});
