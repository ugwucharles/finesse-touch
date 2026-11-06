"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useFoodDetail } from "@/context/FoodDetailContext";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/utils";
import { QuantityControl } from "@/components/commerce/QuantityControl";
import { Button } from "@/components/ui/Button";

export function FoodDetailModal() {
  const { item, isOpen, closeFoodDetail } = useFoodDetail();
  const { addItem, openDrawer, isOpen: isCartOpen } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedVariationIndex, setSelectedVariationIndex] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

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

  // Reset local state whenever a new item is opened
  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setSelectedVariationIndex(0);
      setIsAdded(false);
      setImgError(false);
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

  if (!isOpen || !item) return null;

  const variations = item.variations && item.variations.length > 0 ? item.variations : null;
  const activeVariation = variations ? variations[selectedVariationIndex] || variations[0] : null;

  const currentPrice =
    activeVariation && activeVariation.priceAmount > 0
      ? activeVariation.priceAmount
      : item.priceAmount || 0;

  const displayDescription =
    item.description && item.description.trim().length > 0
      ? item.description
      : "Authentic West African specialty prepared fresh daily with traditional ingredients, herbs, and time-honored seasoning by Finesse Touch Catering.";

  const handleAddToCart = () => {
    const varId = activeVariation?.id || "default";
    const varName = activeVariation?.name || item.variationName || "Regular";
    const itemId = item.id || `dish-${item.name.toLowerCase().replace(/\s+/g, "-")}`;

    addItem({
      id: `${itemId}:${varId}`,
      itemId,
      variationId: varId,
      name: item.name,
      variationName: varName,
      unitPriceAmount: currentPrice,
      currency: item.currency || "USD",
      imageUrl: item.imageUrl,
      description: item.description,
      categoryName: item.categoryName,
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
          {/* Dish Image Banner */}
          <div className="relative aspect-[16/10] w-full bg-stone-100 overflow-hidden">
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
              <div className="w-full h-full bg-gradient-to-br from-amber-50 to-orange-100 flex flex-col items-center justify-center p-6 text-center">
                <span className="text-5xl mb-2">🍲</span>
                <span className="text-xs font-serif text-brand-brown font-semibold tracking-wider uppercase">
                  Finesse Touch Catering
                </span>
              </div>
            )}

            {/* Badges on Image */}
            <div className="absolute top-3 left-3 flex flex-wrap gap-2">
              {item.categoryName && (
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-black/75 text-white backdrop-blur-md shadow-sm">
                  {item.categoryName}
                </span>
              )}
              <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-brand-brown/85 text-brand-peach backdrop-blur-md shadow-sm">
                Pickup Only · Dallas, TX
              </span>
            </div>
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
              {currentPrice > 0 && (
                <div className="text-right shrink-0">
                  <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">
                    Price
                  </span>
                  <span className="font-serif font-black text-brand-orange text-xl sm:text-2xl tabular-nums">
                    {formatCurrency(currentPrice)}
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

            {/* Preparation Guarantee Card */}
            <div className="bg-brand-peach/10 border border-brand-peach/30 rounded-xl p-3 flex items-center gap-3 text-xs text-brand-brown">
              <span className="text-lg shrink-0">✨</span>
              <p className="leading-snug">
                Freshly prepared per order with authentic Nigerian ingredients and spices. Pick up hot & ready in Dallas, TX.
              </p>
            </div>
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
              onClick={handleAddToCart}
              className={`flex-1 py-3 px-5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-warm flex items-center justify-center gap-2 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                isAdded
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
                    Add to Cart · {currentPrice > 0 ? formatCurrency(currentPrice * quantity) : ""}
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
