"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useState,
  useMemo,
} from "react";
import type { CartItem, CartState } from "@/types";

const CART_STORAGE_KEY = "finesse_touch_cart_v1";

type CartAction =
  | { type: "HYDRATE_CART"; payload: CartItem[] }
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: { id: string } }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "SET_DRAWER"; payload: boolean };

function sanitizeHydratedItems(rawItems: unknown[]): CartItem[] {
  const map = new Map<string, CartItem>();

  for (const entry of rawItems) {
    if (!entry || typeof entry !== "object") continue;
    const item = entry as Partial<CartItem>;
    if (
      typeof item.id !== "string" ||
      typeof item.itemId !== "string" ||
      typeof item.variationId !== "string" ||
      typeof item.name !== "string" ||
      typeof item.unitPriceAmount !== "number" ||
      !Number.isFinite(item.unitPriceAmount) ||
      item.unitPriceAmount < 0 ||
      typeof item.quantity !== "number" ||
      !Number.isFinite(item.quantity) ||
      item.quantity < 1
    ) {
      continue;
    }

    const clampedQty = Math.min(99, Math.max(1, Math.floor(item.quantity)));
    const existing = map.get(item.id);
    if (existing) {
      existing.quantity = Math.min(99, existing.quantity + clampedQty);
    } else {
      const modifiers = Array.isArray(item.modifiers)
        ? (item.modifiers.filter(
            (m): m is { id: string; name: string; priceAmount: number } =>
              Boolean(m) &&
              typeof m.id === "string" &&
              typeof m.name === "string" &&
              typeof m.priceAmount === "number"
          ) as { id: string; name: string; priceAmount: number }[])
        : undefined;

      map.set(item.id, {
        id: item.id,
        itemId: item.itemId,
        variationId: item.variationId,
        name: item.name,
        variationName: typeof item.variationName === "string" ? item.variationName : "Regular",
        unitPriceAmount: Math.round(item.unitPriceAmount),
        basePriceAmount: typeof item.basePriceAmount === "number" ? Math.round(item.basePriceAmount) : undefined,
        currency: typeof item.currency === "string" ? item.currency : "USD",
        imageUrl: typeof item.imageUrl === "string" ? item.imageUrl : undefined,
        description: typeof item.description === "string" ? item.description : undefined,
        categoryName: typeof item.categoryName === "string" ? item.categoryName : undefined,
        modifiers: modifiers && modifiers.length > 0 ? modifiers : undefined,
        optionsSummary: typeof item.optionsSummary === "string" ? item.optionsSummary : undefined,
        quantity: clampedQty,
      });
    }
  }

  return Array.from(map.values());
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "HYDRATE_CART": {
      return {
        ...state,
        items: sanitizeHydratedItems(action.payload),
        isOpen: false,
      };
    }

    case "ADD_ITEM": {
      const addQty = Math.min(99, Math.max(1, Math.floor(action.payload.quantity || 1)));
      const existingIndex = state.items.findIndex((i) => i.id === action.payload.id);
      if (existingIndex > -1) {
        const updated = [...state.items];
        const current = updated[existingIndex];
        const newQty = Math.min(99, current.quantity + addQty);
        updated[existingIndex] = { ...current, quantity: newQty };
        return { ...state, items: updated, isOpen: true };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: addQty }],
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

    case "SET_DRAWER": {
      return {
        ...state,
        isOpen: action.payload,
      };
    }

    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  itemCount: number;
  subtotalAmount: number;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    isOpen: false,
  });

  const [isHydrated, setIsHydrated] = useState(false);

  // Safe client-side hydration from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          dispatch({ type: "HYDRATE_CART", payload: parsed as CartItem[] });
        }
      }
    } catch {
      // LocalStorage unavailable or parse error — fallback to empty cart
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Sync state to localStorage on update
  useEffect(() => {
    if (isHydrated) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
      } catch {
        // Handle quota exceeded or private mode
      }
    }
  }, [state.items, isHydrated]);

  const itemCount = useMemo(
    () => state.items.reduce((sum, item) => sum + item.quantity, 0),
    [state.items]
  );

  const subtotalAmount = useMemo(
    () => state.items.reduce((sum, item) => sum + item.unitPriceAmount * item.quantity, 0),
    [state.items]
  );

  const value: CartContextValue = {
    items: state.items,
    isOpen: state.isOpen,
    itemCount,
    subtotalAmount,
    addItem: (item) => dispatch({ type: "ADD_ITEM", payload: item }),
    removeItem: (id) => dispatch({ type: "REMOVE_ITEM", payload: { id } }),
    updateQuantity: (id, quantity) =>
      dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } }),
    clearCart: () => dispatch({ type: "CLEAR_CART" }),
    openDrawer: () => dispatch({ type: "SET_DRAWER", payload: true }),
    closeDrawer: () => dispatch({ type: "SET_DRAWER", payload: false }),
    toggleDrawer: () => dispatch({ type: "SET_DRAWER", payload: !state.isOpen }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
