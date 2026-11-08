"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { siteConfig } from "@/config/site";
import { LocationIcon, UtensilsIcon, LockIcon } from "@/components/ui/Icons";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, itemCount, subtotalAmount } =
    useCart();

  return (
    <div className="py-8 sm:py-12">
      <Container size="default">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-orange mb-1">
              <Link href={siteConfig.links.orderOnline} className="hover:underline">
                ← Back to Menu
              </Link>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-brown">
              Your Order Review
            </h1>
            <p className="text-sm text-stone-500 mt-1">
              Review your meal selection before entering pickup contact details.
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs text-stone-400 hover:text-status-error-text underline underline-offset-2 self-start sm:self-auto"
            >
              Clear Cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          /* Empty State */
          <div className="rounded-xl border border-border bg-surface p-12 text-center max-w-lg mx-auto shadow-subtle space-y-4">
            <div className="w-20 h-20 rounded-full bg-brand-peach/20 mx-auto flex items-center justify-center text-brand-orange">
              <UtensilsIcon className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h2 className="font-serif text-2xl font-bold text-stone-900">
                Your plate is empty
              </h2>
              <p className="text-sm text-stone-500 max-w-xs mx-auto">
                Explore our authentic Nigerian delicacies, daily native soups, and freshly grilled proteins.
              </p>
            </div>
            <div className="pt-2">
              <Link href={siteConfig.links.orderOnline}>
                <Button variant="primary" size="md">
                  Explore Online Menu
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          /* Cart Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Items Column */}
            <div className="lg:col-span-7 bg-surface rounded-xl border border-border p-6 shadow-subtle divide-y divide-border-subtle">
              <div className="pb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-stone-500">
                <span>Selected Dish</span>
                <span>Subtotal</span>
              </div>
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
              <div className="pt-4 flex items-center justify-between text-sm text-stone-600">
                <span>Total Items in Cart:</span>
                <span className="font-bold text-stone-900">{itemCount}</span>
              </div>
            </div>

            {/* Order Summary & Fulfillment Column */}
            <div className="lg:col-span-5 space-y-5">
              {/* Pickup Info Banner */}
              <div className="rounded-xl border border-brand-peach/50 bg-brand-peach/15 p-5 text-sm space-y-2">
                <div className="flex items-center gap-2 text-brand-brown font-bold text-xs uppercase tracking-wider">
                  <LocationIcon className="w-4 h-4 text-brand-orange" />
                  <span>Storefront Pickup Location</span>
                </div>
                <p className="font-semibold text-stone-900 text-sm">
                  {siteConfig.location}
                </p>
                <p className="text-xs text-stone-600">
                  All online orders are freshly prepared for in-store pickup to guarantee top quality and piping hot freshness.
                </p>
              </div>

              {/* Cost Summary Box */}
              <div className="rounded-xl border border-border bg-surface p-6 shadow-subtle space-y-4">
                <h2 className="font-serif font-bold text-lg text-brand-brown border-b border-border-subtle pb-3">
                  Order Summary
                </h2>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-stone-900 tabular-nums">
                      {formatCurrency(subtotalAmount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-stone-600">
                    <span>Pickup Fee</span>
                    <span className="text-status-success-text font-medium">Free</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-stone-400">
                    <span>Sales Tax</span>
                    <span>Calculated by Square</span>
                  </div>

                  <div className="border-t border-border-subtle pt-3 flex items-center justify-between text-lg font-bold text-brand-brown">
                    <span>Estimated Total</span>
                    <span className="text-xl text-brand-orange tabular-nums">
                      {formatCurrency(subtotalAmount)}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link href="/checkout" className="block w-full">
                    <Button fullWidth size="lg" variant="primary" className="shadow-warm">
                      Proceed to Checkout →
                    </Button>
                  </Link>
                </div>

                <div className="p-3 rounded bg-surface-muted border border-border-subtle text-center text-xs text-stone-500 flex items-center justify-center gap-1.5">
                  <LockIcon className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                  <span>Payments are processed securely on our checkout page via Square PCI-DSS Level 1 encryption.</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
