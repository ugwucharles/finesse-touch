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
import { ShoppingBagIcon } from "@/components/ui/Icons";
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

  // Stable checkout attempt ID preserved across retries of the same payment attempt.
  // Stored in sessionStorage with localStorage backup to preserve across tab refreshes and recovery.
  const [checkoutAttemptId, setCheckoutAttemptId] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const saved =
        sessionStorage.getItem("ft_checkout_attempt_id") ||
        localStorage.getItem("ft_checkout_attempt_id");
      if (saved) return saved;
      const initialId = `ft_att_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      sessionStorage.setItem("ft_checkout_attempt_id", initialId);
      localStorage.setItem("ft_checkout_attempt_id", initialId);
      return initialId;
    }
    return `ft_att_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  });

  // Track the full checkout state: cart items, variations, quantities, and customer details.
  // If ANY of these change, the previous attempt is invalidated and a fresh attempt ID is generated.
  const itemsSignature = items.map((i) => `${i.itemId}:${i.variationId}:${i.quantity}`).join("|");
  const fullSignature = `${itemsSignature}::${customer.fullName.trim()}::${customer.email.trim()}::${customer.phone.trim()}::${customer.notes?.trim() || ""}`;
  const prevSignatureRef = React.useRef(fullSignature);

  React.useEffect(() => {
    if (prevSignatureRef.current !== fullSignature) {
      prevSignatureRef.current = fullSignature;
      const newAttemptId = `ft_att_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      setCheckoutAttemptId(newAttemptId);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("ft_checkout_attempt_id", newAttemptId);
        localStorage.setItem("ft_checkout_attempt_id", newAttemptId);
      }
    }
  }, [fullSignature]);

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
   * Single authoritative payment flow with stable checkoutAttemptId.
   */
  const handlePayWithToken = async (sourceId: string) => {
    if (isSubmitting) return; // Prevent repeated clicks and duplicate network requests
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
            modifierIds: i.modifiers ? i.modifiers.map((m) => m.id) : undefined,
          })),
          customer: {
            fullName: customer.fullName.trim(),
            email: customer.email.trim(),
            phone: customer.phone.trim(),
            notes: customer.notes?.trim() || undefined,
          },
          checkoutAttemptId,
          idempotencyKey: checkoutAttemptId,
          sourceId,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.mismatch) {
          const freshId = `ft_att_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
          setCheckoutAttemptId(freshId);
          if (typeof window !== "undefined") {
            sessionStorage.setItem("ft_checkout_attempt_id", freshId);
            localStorage.setItem("ft_checkout_attempt_id", freshId);
          }
        }
        throw new Error(data.error || "Payment was declined. Please try another card.");
      }

      // Successful or confirmed recovery: clean up attempt ID and route to success receipt
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("ft_checkout_attempt_id");
        localStorage.removeItem("ft_checkout_attempt_id");
      }
      router.push(`/checkout/success?orderId=${data.orderId}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An error occurred while processing payment.";
      setErrorMessage(msg);
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="py-16">
        <Container size="default">
          <div className="rounded-xl border border-border bg-surface p-12 text-center max-w-md mx-auto shadow-subtle space-y-4">
            <div className="w-16 h-16 rounded-full bg-brand-peach/30 text-brand-orange mx-auto flex items-center justify-center">
              <ShoppingBagIcon className="w-8 h-8" />
            </div>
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
              validateCustomerDetails={validate}
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
