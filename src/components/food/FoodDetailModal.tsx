"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import Image from "next/image";
import { useFoodDetail } from "@/context/FoodDetailContext";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/utils";
import { QuantityControl } from "@/components/commerce/QuantityControl";
import { Button } from "@/components/ui/Button";
import { FlameIcon } from "@/components/ui/Icons";
import type { NormalizedModifierList, NormalizedModifier, CartItemModifier } from "@/types";

export function FoodDetailModal() {
  const { item, isOpen, closeFoodDetail } = useFoodDetail();
  const { addItem, openDrawer, isOpen: isCartOpen } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedVariationIndex, setSelectedVariationIndex] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [selectedModifiersByList, setSelectedModifiersByList] = useState<Record<string, Set<string>>>({});

  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else if (!isCartOpen) {
      document.body.style.overflow = "";
    }
    return () => {
      if (!isCartOpen) {
        document.body.style.overflow = "";
      }
    };
  }, [isOpen, isCartOpen]);

  // Rule: All meals contain spice level EXCEPT Ayamase and Ofada sauce
  const isAyamaseOrOfada = Boolean(
    item && (
      /\b(ayamase|ofada)\b/i.test(item.name || "") ||
      /\b(ayamase|ofada)\b/i.test(item.description || "")
    )
  );

  const activeModifierLists = useMemo(() => {
    if (!item?.modifierLists) return [];
    return item.modifierLists.filter((list) => {
      if (isAyamaseOrOfada && /spice|heat\s*level|pepper\s*level/i.test(list.name)) {
        return false;
      }
      return true;
    });
  }, [item?.modifierLists, isAyamaseOrOfada]);

  // Reset local state & initialize default modifiers whenever a new item is opened
  useEffect(() => {
    if (isOpen && item) {
      setQuantity(1);
      setSelectedVariationIndex(0);
      setIsAdded(false);
      setImgError(false);

      const initialMap: Record<string, Set<string>> = {};
      if (activeModifierLists.length > 0) {
        activeModifierLists.forEach((list) => {
          const set = new Set<string>();
          const mods = list.modifiers || [];
          // If required single selection, default to the first available option so user is ready
          if (list.selectionType === "SINGLE" && mods.length > 0) {
            const defaultMod = mods.find((m) => m.onByDefault) || mods[0];
            if (defaultMod) set.add(defaultMod.id);
          } else {
            mods
              .filter((m) => m.onByDefault)
              .forEach((m) => set.add(m.id));
          }
          initialMap[list.id] = set;
        });
      }
      setSelectedModifiersByList(initialMap);

      previousActiveElementRef.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
    } else if (previousActiveElementRef.current) {
      previousActiveElementRef.current.focus();
      previousActiveElementRef.current = null;
    }
  }, [isOpen, item]);

  // Handle keyboard events (Escape and Tab focus trapping)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeFoodDetail();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeFoodDetail]);

  // Calculate modifier total price (MUST be called before early return to respect Rules of Hooks)
  const totalModifierPrice = useMemo(() => {
    let sum = 0;
    if (activeModifierLists.length > 0) {
      activeModifierLists.forEach((list) => {
        const set = selectedModifiersByList[list.id];
        if (set && list.modifiers) {
          list.modifiers.forEach((mod) => {
            if (set.has(mod.id)) {
              sum += mod.priceAmount;
            }
          });
        }
      });
    }
    return sum;
  }, [activeModifierLists, selectedModifiersByList]);

  // Validate required selections (MUST be called before early return to respect Rules of Hooks)
  const isCustomizationValid = useMemo(() => {
    if (activeModifierLists.length === 0) return true;
    for (const list of activeModifierLists) {
      const min = list.minSelected != null && list.minSelected > 0
        ? list.minSelected
        : (list.selectionType === "SINGLE" ? 1 : 0);
      if (min > 0) {
        const count = selectedModifiersByList[list.id]?.size || 0;
        if (count < min) return false;
      }
    }
    return true;
  }, [activeModifierLists, selectedModifiersByList]);

  if (!isOpen || !item) return null;

  const variations = item.variations && item.variations.length > 0 ? item.variations : null;
  const activeVariation = variations ? variations[selectedVariationIndex] || variations[0] : null;

  const basePrice =
    activeVariation && activeVariation.priceAmount > 0
      ? activeVariation.priceAmount
      : item.priceAmount || 0;

  const activeUnitPrice = basePrice + totalModifierPrice;

  const displayDescription =
    item.description && item.description.trim().length > 0
      ? item.description
      : "Authentic West African specialty prepared fresh daily with traditional ingredients, herbs, and time-honored seasoning by Finesse Touch Catering.";

  const handleToggleModifier = (list: NormalizedModifierList, mod: NormalizedModifier) => {
    setSelectedModifiersByList((prev) => {
      const currentSet = new Set(prev[list.id] || []);
      const isSingle = list.selectionType === "SINGLE" || list.maxSelected === 1;

      if (isSingle) {
        currentSet.clear();
        currentSet.add(mod.id);
      } else {
        if (currentSet.has(mod.id)) {
          currentSet.delete(mod.id);
        } else {
          if (list.maxSelected != null && list.maxSelected > 0 && currentSet.size >= list.maxSelected) {
            return prev;
          }
          currentSet.add(mod.id);
        }
      }

      return {
        ...prev,
        [list.id]: currentSet,
      };
    });
  };

  const handleAddToCart = () => {
    if (!isCustomizationValid) return;

    const varId = activeVariation?.id || "default";
    const varName = activeVariation?.name || item.variationName || "Regular";
    const itemId = item.id || `dish-${item.name.toLowerCase().replace(/\s+/g, "-")}`;

    const chosenModifiers: CartItemModifier[] = [];
    const formattedGroups: string[] = [];
    if (activeModifierLists.length > 0) {
      activeModifierLists.forEach((list) => {
        const set = selectedModifiersByList[list.id];
        if (set && list.modifiers) {
          const groupChosen: string[] = [];
          list.modifiers.forEach((mod) => {
            if (set.has(mod.id)) {
              chosenModifiers.push({
                id: mod.id,
                name: mod.name,
                priceAmount: mod.priceAmount,
              });
              groupChosen.push(
                mod.name + (mod.priceAmount > 0 ? ` (+${formatCurrency(mod.priceAmount)})` : "")
              );
            }
          });
          if (groupChosen.length > 0) {
            const cleanTitle = list.name.replace(/^(Choose|Select)\s+(Your\s+)?/i, "").trim();
            formattedGroups.push(`${cleanTitle}: ${groupChosen.join(", ")}`);
          }
        }
      });
    }

    const sortedModIds = chosenModifiers.map((m) => m.id).sort().join(",");
    const cartId = sortedModIds ? `${itemId}:${varId}:${sortedModIds}` : `${itemId}:${varId}`;

    const optionsSummary = formattedGroups.length > 0
      ? formattedGroups.join(" · ")
      : undefined;

    addItem({
      id: cartId,
      itemId,
      variationId: varId,
      name: item.name,
      variationName: varName,
      unitPriceAmount: activeUnitPrice,
      basePriceAmount: basePrice,
      currency: item.currency || "USD",
      imageUrl: item.imageUrl,
      description: item.description,
      categoryName: item.categoryName,
      modifiers: chosenModifiers.length > 0 ? chosenModifiers : undefined,
      optionsSummary,
      quantity,
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const handleViewOrder = () => {
    closeFoodDetail();
    openDrawer();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="food-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/65 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={closeFoodDetail}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        ref={modalRef}
        className="relative w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 fade-in duration-200 border border-stone-200"
      >
        {/* Close Button floating over image or header */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={closeFoodDetail}
          className="absolute top-3.5 right-3.5 z-20 p-2 text-stone-700 bg-white/90 hover:bg-white rounded-full shadow-md hover:text-black transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          aria-label="Close food description"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Dish Image Banner (Square 1:1 view) */}
          <div className="relative aspect-square w-full bg-stone-100 overflow-hidden">
            {item.imageUrl && !imgError ? (
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                priority
                sizes="(max-width: 640px) 100vw, 512px"
                onError={() => setImgError(true)}
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#FDFBF7] via-amber-50/50 to-orange-50/70 flex flex-col items-center justify-center p-8 text-center">
                <div className="relative w-44 h-24 sm:w-52 sm:h-28">
                  <Image
                    src="/images/logo.png"
                    alt={item.name}
                    fill
                    sizes="220px"
                    className="object-contain"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Details Body */}
          <div className="p-5 sm:p-6 space-y-4">
            {/* Title & Price Header */}
            <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3">
              <div className="space-y-1">
                <h2
                  id="food-modal-title"
                  className="font-serif font-bold text-xl sm:text-2xl text-stone-900 leading-snug"
                >
                  {item.name}
                </h2>
                {item.variationName && item.variationName !== "Regular" && (
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-peach/30 text-brand-brown">
                    Option: {item.variationName}
                  </span>
                )}
              </div>
              {activeUnitPrice > 0 && (
                <div className="text-right shrink-0">
                  <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">
                    Price
                  </span>
                  <span className="font-serif font-black text-brand-orange text-xl sm:text-2xl tabular-nums">
                    {formatCurrency(activeUnitPrice)}
                  </span>
                </div>
              )}
            </div>

            {/* Authentic Food Description */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                About this Dish
              </h3>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed whitespace-pre-line">
                {displayDescription}
              </p>
            </div>

            {/* Variations / Portions Selector */}
            {variations && variations.length > 1 && (
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400 block">
                  Select Size / Option:
                </span>
                <div className="grid grid-cols-2 gap-2" role="group" aria-label={`Options for ${item.name}`}>
                  {variations.map((v, idx) => {
                    const isSelected = idx === selectedVariationIndex;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedVariationIndex(idx)}
                        className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? "border-brand-orange bg-brand-peach/20 text-brand-brown ring-1 ring-brand-orange shadow-xs"
                            : "border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800"
                        }`}
                      >
                        <span className="text-xs font-bold leading-snug">{v.name}</span>
                        {v.priceAmount > 0 && (
                          <span className="text-xs font-semibold text-brand-orange mt-1">
                            {formatCurrency(v.priceAmount)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Customize Your Order Section (Square Modifiers) */}
            {activeModifierLists.length > 0 && (
              <div className="space-y-4 pt-3 border-t border-stone-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900">
                    Customize Your Order
                  </h3>
                  <span className="text-[11px] font-semibold text-brand-orange bg-brand-peach/30 px-2.5 py-0.5 rounded-full">
                    Kitchen Selections
                  </span>
                </div>

                {[...activeModifierLists]
                  .sort((a, b) => {
                    const aSpice = /spice\s*level/i.test(a.name) ? -1 : 0;
                    const bSpice = /spice\s*level/i.test(b.name) ? -1 : 0;
                    if (aSpice !== bSpice) return aSpice - bSpice;
                    const aReq = a.selectionType === "SINGLE" || (a.minSelected != null && a.minSelected > 0) ? 0 : 1;
                    const bReq = b.selectionType === "SINGLE" || (b.minSelected != null && b.minSelected > 0) ? 0 : 1;
                    return aReq - bReq;
                  })
                  .map((list) => {
                  const isSingle = list.selectionType === "SINGLE" || list.maxSelected === 1;
                  const isRequired = isSingle || (list.minSelected != null && list.minSelected > 0);
                  const isSpiceList = /spice\s*level/i.test(list.name);
                  const selectedSet = selectedModifiersByList[list.id] || new Set();
                  const mods = list.modifiers || [];

                  const getSpiceFlameCount = (modName: string) => {
                    if (!isSpiceList) return 0;
                    const lower = modName.toLowerCase();
                    if (lower.includes("extra")) return 3;
                    if (lower.includes("spicy") || lower.includes("hot")) return 2;
                    if (lower.includes("medium")) return 2;
                    if (lower.includes("mild")) return 1;
                    return 0;
                  };

                  return (
                    <div
                      key={list.id}
                      className="bg-stone-50/70 border border-stone-200/80 rounded-2xl p-3.5 sm:p-4 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif font-bold text-sm text-stone-900 flex items-center gap-1.5">
                          {isSpiceList && <FlameIcon className="w-3.5 h-3.5 text-brand-orange" />}
                          {list.name}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            isRequired
                              ? "bg-amber-100 text-amber-900 border border-amber-200"
                              : "bg-stone-200/80 text-stone-600"
                          }`}
                        >
                          {isRequired ? "Required · Choose 1" : "Optional Add-On"}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="group" aria-label={list.name}>
                        {mods.map((mod) => {
                          const isSelected = selectedSet.has(mod.id);
                          const flameCount = getSpiceFlameCount(mod.name);
                          return (
                            <button
                              key={mod.id}
                              type="button"
                              onClick={() => handleToggleModifier(list, mod)}
                              className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                                isSelected
                                  ? "border-brand-orange bg-brand-peach/25 text-brand-brown ring-1 ring-brand-orange shadow-xs font-semibold"
                                  : "border-stone-200 bg-white hover:bg-stone-50 text-stone-800"
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <div
                                  className={`w-4 h-4 rounded-${isSingle ? "full" : "md"} border flex items-center justify-center shrink-0 transition-colors ${
                                    isSelected
                                      ? "border-brand-orange bg-brand-orange text-white"
                                      : "border-stone-300 bg-white"
                                  }`}
                                >
                                  {isSelected && (
                                    <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5}>
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                  )}
                                </div>
                                <span className="text-xs truncate flex items-center gap-1">
                                  <span>{mod.name}</span>
                                  {flameCount > 0 && (
                                    <span className="inline-flex items-center text-brand-orange ml-0.5">
                                      {Array.from({ length: flameCount }).map((_, i) => (
                                        <FlameIcon key={i} className="w-3 h-3 inline" />
                                      ))}
                                    </span>
                                  )}
                                </span>
                              </div>
                              <span className="text-xs shrink-0 font-medium text-stone-600">
                                {mod.priceAmount > 0 ? `+${formatCurrency(mod.priceAmount)}` : "Free"}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-4 sm:p-5 border-t border-stone-100 bg-stone-50/80 flex flex-col sm:flex-row items-center gap-3">
          {/* Quantity Selector */}
          <div className="flex items-center justify-between w-full sm:w-auto gap-3">
            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider sm:hidden">
              Quantity:
            </span>
            <QuantityControl
              value={quantity}
              min={1}
              max={20}
              size="md"
              onIncrement={() => setQuantity((q) => Math.min(20, q + 1))}
              onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
            />
          </div>

          {/* Add to Order Button */}
          <div className="flex-1 w-full flex items-center gap-2">
            <button
              type="button"
              disabled={!isCustomizationValid}
              onClick={handleAddToCart}
              className={`flex-1 py-3 px-5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-warm flex items-center justify-center gap-2 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                !isCustomizationValid
                  ? "bg-stone-300 text-stone-500 cursor-not-allowed opacity-70"
                  : isAdded
                  ? "bg-emerald-600 text-white"
                  : "bg-brand-orange text-white hover:bg-brand-orange-hover"
              }`}
            >
              {isAdded ? (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Added {quantity > 1 ? `(${quantity}) ` : ""}to Order</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  <span>
                    Add to Cart · {activeUnitPrice > 0 ? formatCurrency(activeUnitPrice * quantity) : ""}
                  </span>
                </>
              )}
            </button>

            {isAdded && (
              <Button
                variant="outline"
                size="md"
                onClick={handleViewOrder}
                className="text-xs uppercase font-bold tracking-wider shrink-0"
              >
                View Order
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
