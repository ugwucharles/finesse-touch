"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { CartItemRow } from "./CartItemRow";
import { siteConfig } from "@/config/site";
import { LocationIcon } from "@/components/ui/Icons";

export function CartModal() {
  const { items, isOpen, closeDrawer, updateQuantity, removeItem, itemCount, subtotalAmount } =
    useCart();

  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  // Manage focus when modal opens and closes
  useEffect(() => {
    if (isOpen) {
      previousActiveElementRef.current = document.activeElement as HTMLElement | null;
      // Focus close button initially
      requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
    } else if (previousActiveElementRef.current) {
      previousActiveElementRef.current.focus();
      previousActiveElementRef.current = null;
    }
  }, [isOpen]);

  // Trap focus and handle Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeDrawer();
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
  }, [isOpen, closeDrawer]);

  // Lock scroll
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div
        ref={modalRef}
        className="relative w-full max-w-sm sm:max-w-[400px] bg-white rounded-2xl shadow-2xl flex flex-col max-h-[82vh] overflow-hidden animate-in zoom-in-95 fade-in duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            {/* Black Cart Icon */}
            <svg
              className="w-5 h-5 text-black shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
              />
            </svg>
            <h2 id="cart-modal-title" className="font-serif font-bold text-base text-brand-brown">
              Your Order
            </h2>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-peach/30 text-brand-brown">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeDrawer}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            aria-label="Close cart"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Pickup badge */}
        <div className="px-5 py-2 bg-brand-peach/15 border-b border-brand-peach/30 text-[11px] text-brand-brown flex items-center justify-between">
          <span className="font-medium inline-flex items-center gap-1.5">
            <LocationIcon className="w-3.5 h-3.5 text-brand-orange" />
            Fulfillment:
          </span>
          <span className="font-bold">Pickup Only · Dallas, TX</span>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 divide-y divide-stone-100">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-9 space-y-3">
              <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-black"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.75"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                  />
                </svg>
              </div>
              <div className="space-y-1">
                <h3 className="font-serif font-bold text-base text-stone-800">We saved you a plate</h3>
                <p className="text-xs text-stone-600 max-w-[240px]">
                  Your cart is empty. Add fresh jollof, native soups, and sides from our kitchen.
                </p>
              </div>
              <Link href={siteConfig.links.orderOnline} onClick={closeDrawer}>
                <Button variant="primary" size="sm">Browse Menu</Button>
              </Link>
            </div>
          ) : (
            <div className="py-1.5">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  compact
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-stone-100 bg-stone-50/50 space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900 tabular-nums">{formatCurrency(subtotalAmount)}</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-stone-500">
                <span>Taxes & pickup calculated at checkout</span>
                <span>Square Checkout</span>
              </div>
              <div className="border-t border-stone-200 pt-1.5 flex items-center justify-between font-bold text-brand-brown text-sm">
                <span>Estimated Total</span>
                <span className="text-base text-brand-orange tabular-nums">{formatCurrency(subtotalAmount)}</span>
              </div>
            </div>
            <div className="space-y-2">
              <Link href="/checkout" onClick={closeDrawer} className="block w-full">
                <Button fullWidth size="md" variant="primary" className="shadow-warm text-xs font-bold uppercase tracking-wider">
                  Proceed to Checkout ({formatCurrency(subtotalAmount)})
                </Button>
              </Link>
              <Link href="/cart" onClick={closeDrawer} className="block w-full">
                <Button fullWidth size="sm" variant="outline" className="text-xs">
                  View Full Cart
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
