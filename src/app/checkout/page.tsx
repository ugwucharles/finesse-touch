"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { CustomerDetailsForm } from "@/components/checkout/CustomerDetailsForm";
import { OrderReviewSummary } from "@/components/checkout/OrderReviewSummary";
import { SquarePaymentForm } from "@/components/checkout/SquarePaymentForm";
import { siteConfig } from "@/config/site";
import type { CustomerDetails } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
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

  /**
   * Processes in-page payment token from Square Web Payments SDK.
   */
  const handlePayWithToken = async (sourceId: string) => {
    setErrorMessage(null);

    if (items.length === 0) {
      setErrorMessage("Your cart is empty. Please select menu items to checkout.");
      return;
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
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
          sourceId,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Payment was declined. Please try another card.");
      }

      // Route to authoritative success receipt page
      router.push(`/checkout/success?orderId=${data.orderId}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An error occurred while processing payment.";
      setErrorMessage(msg);
      setIsSubmitting(false);
    }
  };

  /**
   * Fallback for customers who prefer external Square Hosted Checkout.
   */
  const handleFallbackToHosted = async () => {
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
            Provide your contact details and pay securely using credit, debit, or digital wallet.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6">
            <Alert variant="error" title="Payment Notice">
              {errorMessage}
            </Alert>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Customer Form */}
          <div className="lg:col-span-7 space-y-6">
            <CustomerDetailsForm
              details={customer}
              onChange={setCustomer}
              errors={errors}
            />
          </div>

          {/* Right Column: Order Summary & In-Page Square Payment Form */}
          <div className="lg:col-span-5 space-y-5">
            <OrderReviewSummary items={items} subtotalAmount={subtotalAmount} />

            <SquarePaymentForm
              totalAmount={subtotalAmount}
              isSubmitting={isSubmitting}
              onPayWithToken={handlePayWithToken}
              onFallbackToHosted={handleFallbackToHosted}
              validateCustomerDetails={validate}
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
