"use client";

import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import type { FoodDetailItem } from "@/types";

interface FoodDetailContextType {
  item: FoodDetailItem | null;
  isOpen: boolean;
  openFoodDetail: (item: FoodDetailItem) => void;
  closeFoodDetail: () => void;
}

const FoodDetailContext = createContext<FoodDetailContextType | undefined>(undefined);

export function FoodDetailProvider({ children }: { children: React.ReactNode }) {
  const [item, setItem] = useState<FoodDetailItem | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openFoodDetail = useCallback((foodItem: FoodDetailItem) => {
    const isAyamaseOrOfada = Boolean(
      foodItem && (
        /\b(ayamase|ofada)\b/i.test(foodItem.name || "") ||
        /\b(ayamase|ofada)\b/i.test(foodItem.description || "")
      )
    );
    const sanitizedItem =
      isAyamaseOrOfada && foodItem.modifierLists
        ? {
            ...foodItem,
            modifierLists: foodItem.modifierLists.filter(
              (l) => !/spice|heat\s*level|pepper\s*level/i.test(l.name)
            ),
          }
        : foodItem;
    setItem(sanitizedItem);
    setIsOpen(true);
  }, []);

  const closeFoodDetail = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      item,
      isOpen,
      openFoodDetail,
      closeFoodDetail,
    }),
    [item, isOpen, openFoodDetail, closeFoodDetail]
  );

  return (
    <FoodDetailContext.Provider value={value}>
      {children}
    </FoodDetailContext.Provider>
  );
}

export function useFoodDetail() {
  const context = useContext(FoodDetailContext);
  if (!context) {
    throw new Error("useFoodDetail must be used within a FoodDetailProvider");
  }
  return context;
}
