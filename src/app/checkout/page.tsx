"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { CustomerDetailsForm } from "@/components/checkout/CustomerDetailsForm";
import { OrderReviewSummary } from "@/components/checkout/OrderReviewSummary";
import { siteConfig } from "@/config/site";
import type { CustomerDetails } from "@/types";

export default function CheckoutPage() {
  const { items, subtotalAmount } = useCart();

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: "",
    email: "",
    phone: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const validate = (): boolean => {
    const errs: Partial<Record<keyof CustomerDetails, string>> = {};

    if (!customer.fullName.trim()) {
      errs.fullName = "Please enter your full name.";
    }

    const emailTrim = customer.email.trim();
    if (!emailTrim) {
      errs.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      errs.email = "Please enter a valid email address.";
    }

    const phoneTrim = customer.phone.trim();
    if (!phoneTrim) {
      errs.phone = "Please enter your contact phone number.";
    } else if (phoneTrim.replace(/\D/g, "").length < 10) {
      errs.phone = "Please enter a valid 10-digit phone number.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (items.length === 0) {
      setErrorMessage("Your cart is empty. Please select dishes from our menu before checking out.");
      return;
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Stable idempotency key generated per checkout attempt
      const idempotencyKey = `ft_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: items.map((i) => ({
            itemId: i.itemId,
            variationId: i.variationId,
            quantity: i.quantity,
          })),
          customer: {
            fullName: customer.fullName.trim(),
            email: customer.email.trim(),
            phone: customer.phone.trim(),
            notes: customer.notes?.trim() || undefined,
          },
          idempotencyKey,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.checkoutUrl) {
        throw new Error(data.error || "Unable to initialize Square payment.");
      }

      // Redirect customer to Square's hosted checkout page
      window.location.href = data.checkoutUrl;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      setErrorMessage(msg);
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="py-16">
        <Container size="default">
          <div className="rounded-xl border border-border bg-surface p-12 text-center max-w-md mx-auto shadow-subtle space-y-4">
            <div className="text-4xl">🛍️</div>
            <h1 className="font-serif text-2xl font-bold text-stone-900">
              Your cart is empty
            </h1>
            <p className="text-sm text-stone-500">
              Please add items from our online menu before proceeding to checkout.
            </p>
            <div className="pt-2">
              <Link href={siteConfig.links.orderOnline}>
                <Button variant="primary">Return to Menu</Button>
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-8 sm:py-12">
      <Container size="default">
        {/* Header & Breadcrumb */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-orange mb-1">
            <Link href="/cart" className="hover:underline">
              ← Return to Cart
            </Link>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-brown">
            Pickup Checkout
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Provide your contact details and proceed to secure Square payment.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6">
            <Alert variant="error" title="Checkout Notice">
              {errorMessage}
            </Alert>
          </div>
        )}

        <form onSubmit={handleProceedToPayment}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Customer Form */}
            <div className="lg:col-span-7 space-y-6">
              <CustomerDetailsForm
                details={customer}
                onChange={setCustomer}
                errors={errors}
              />
            </div>

            {/* Right Column: Order Summary & Pay Button */}
            <div className="lg:col-span-5 space-y-5">
              <OrderReviewSummary items={items} subtotalAmount={subtotalAmount} />

              <div className="bg-surface rounded-xl border border-border p-6 shadow-subtle space-y-3">
                <Button
                  type="submit"
                  fullWidth
                  size="lg"
                  variant="primary"
                  isLoading={isSubmitting}
                  className="shadow-warm text-base"
                >
                  Pay via Square &bull; {formatCurrency(subtotalAmount)}
                </Button>

                <p className="text-[11px] text-center text-stone-400 leading-relaxed">
                  🔒 Clicking Pay redirects to Square&apos;s secure portal to enter card, Apple Pay, or Google Pay.
                </p>
              </div>
            </div>
          </div>
        </form>
      </Container>
    </div>
  );
}
