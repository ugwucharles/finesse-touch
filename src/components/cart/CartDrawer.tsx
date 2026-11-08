"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { CartItemRow } from "./CartItemRow";
import { siteConfig } from "@/config/site";
import { ShoppingBagIcon, LocationIcon, UtensilsIcon } from "@/components/ui/Icons";

export function CartDrawer() {
  const { items, isOpen, closeDrawer, updateQuantity, removeItem, itemCount, subtotalAmount } =
    useCart();

  // Close on Escape key press
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        closeDrawer();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeDrawer]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md transform bg-surface shadow-2xl transition duration-300 ease-in-out flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-border-subtle bg-surface">
            <div className="flex items-center gap-2.5">
              <ShoppingBagIcon className="w-5 h-5 text-brand-orange" />
              <h2 className="font-serif font-bold text-lg text-brand-brown">
                Your Order
              </h2>
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-brand-peach/30 text-brand-brown">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
            </div>

            <button
              type="button"
              onClick={closeDrawer}
              className="p-2 -mr-2 text-stone-400 hover:text-stone-700 rounded-full hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              aria-label="Close cart drawer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Fulfillment Banner */}
          <div className="px-6 py-2.5 bg-brand-peach/15 border-b border-brand-peach/30 text-xs text-brand-brown flex items-center justify-between">
            <span className="font-medium inline-flex items-center gap-1.5">
              <LocationIcon className="w-3.5 h-3.5 text-brand-orange" />
              Fulfillment Method:
            </span>
            <span className="font-bold">Pickup Only (Dallas, TX)</span>
          </div>

          {/* Item List */}
          <div className="flex-1 overflow-y-auto px-6 divide-y divide-border-subtle">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-brand-peach/20 flex items-center justify-center text-brand-orange">
                  <UtensilsIcon className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-lg text-stone-800">
                    We saved you a plate
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500 max-w-xs">
                    Your cart is currently empty. Add fresh jollof, native soups, and sides from our kitchen.
                  </p>
                </div>
                <Link href={siteConfig.links.orderOnline} onClick={closeDrawer}>
                  <Button variant="primary" size="sm">
                    Browse Menu
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="py-2">
                {items.map((item) => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t border-border-subtle bg-surface-muted/50 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-stone-900 tabular-nums">
                    {formatCurrency(subtotalAmount)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-stone-400">
                  <span>Taxes & pickup calculated at checkout</span>
                  <span>Square Checkout</span>
                </div>
                <div className="border-t border-border-subtle pt-2 flex items-center justify-between text-base font-bold text-brand-brown">
                  <span>Estimated Total</span>
                  <span className="text-lg text-brand-orange tabular-nums">
                    {formatCurrency(subtotalAmount)}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <Link href="/checkout" onClick={closeDrawer} className="block w-full">
                  <Button fullWidth size="lg" variant="primary" className="shadow-warm">
                    Proceed to Checkout ({formatCurrency(subtotalAmount)})
                  </Button>
                </Link>
                <Link href="/cart" onClick={closeDrawer} className="block w-full">
                  <Button fullWidth size="sm" variant="outline">
                    View Full Cart Details
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
