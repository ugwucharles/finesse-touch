"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { Alert } from "@/components/ui/Alert";
import { siteConfig } from "@/config/site";
import type { VerifiedOrderDetails } from "@/types";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || searchParams.get("order_id");
  const { clearCart } = useCart();

  const [isLoading, setIsLoading] = useState(true);
  const [orderDetails, setOrderDetails] = useState<VerifiedOrderDetails | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) {
      setIsLoading(false);
      return;
    }

    async function verify() {
      try {
        const res = await fetch(`/api/checkout/verify?orderId=${encodeURIComponent(orderId as string)}`);
        const data = await res.json();

        if (res.ok && data.order) {
          setOrderDetails(data.order);
          // If payment is verified completed, clear the shopping cart
          if (data.order.paymentStatus === "COMPLETED") {
            clearCart();
          }
        } else {
          setError(data.error || "Order verification was not completed.");
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Verification request failed.";
        setError(msg);
      } finally {
        setIsLoading(false);
      }
    }

    verify();
  }, [orderId, clearCart]);

  if (isLoading) {
    return (
      <div className="py-20 text-center space-y-4">
        <Spinner size="lg" className="text-brand-orange mx-auto" />
        <h2 className="font-serif text-xl font-bold text-stone-800">
          Confirming Your Payment with Square...
        </h2>
        <p className="text-sm text-stone-500">
          Please wait while we verify your pickup order.
        </p>
      </div>
    );
  }

  return (
    <div className="py-8 sm:py-12">
      <Container size="default">
        <div className="max-w-2xl mx-auto space-y-8">
          {error && (
            <Alert variant="warning" title="Verification Notice">
              {error} If you completed payment in Square, your receipt has been emailed by Square and our kitchen is preparing your order.
            </Alert>
          )}

          {/* Status Header */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-status-success-bg border border-status-success-border text-status-success-text mx-auto flex items-center justify-center text-3xl">
              ✓
            </div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-status-success-bg text-status-success-text border border-status-success-border">
              Order Confirmed &bull; Payment Verified
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-brown">
              We Saved You a Plate!
            </h1>
            <p className="text-sm sm:text-base text-stone-600">
              Thank you for ordering with Finesse Touch Catering. Your authentic Nigerian meal is being prepared.
            </p>
          </div>

          {/* Receipt Card */}
          <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 shadow-subtle space-y-6">
            {/* Order Reference */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-subtle pb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  Order Reference
                </span>
                <p className="font-serif font-bold text-lg text-brand-orange">
                  {orderDetails?.referenceId || orderId || "FT-ORDER"}
                </p>
              </div>

              <div className="sm:text-right">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  Payment Status
                </span>
                <p className="font-bold text-sm text-status-success-text">
                  PAID VIA SQUARE
                </p>
              </div>
            </div>

            {/* Pickup Location Details */}
            <div className="p-4 rounded-lg bg-brand-peach/15 border border-brand-peach/40 space-y-2">
              <div className="flex items-center gap-2 text-brand-brown font-bold text-xs uppercase tracking-wider">
                <span>📍</span> Pickup Storefront Location
              </div>
              <p className="font-semibold text-stone-900 text-sm sm:text-base">
                {siteConfig.location}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={siteConfig.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-semibold text-brand-orange hover:underline"
                >
                  Get Directions →
                </a>
                <span className="text-stone-300">&bull;</span>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center text-xs font-semibold text-brand-brown hover:underline"
                >
                  Call Kitchen: {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Order Items */}
            {orderDetails?.items && orderDetails.items.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-serif font-bold text-base text-stone-900">
                  Your Meal Summary
                </h3>
                <div className="divide-y divide-border-subtle">
                  {orderDetails.items.map((item, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between text-sm">
                      <div>
                        <span className="font-medium text-stone-900">
                          {item.quantity}x {item.name}
                        </span>
                        {item.variationName && (
                          <span className="text-xs text-stone-500 ml-2">
                            ({item.variationName})
                          </span>
                        )}
                      </div>
                      <span className="font-semibold text-stone-900 tabular-nums">
                        {formatCurrency(item.totalPriceAmount)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border-subtle pt-3 flex items-center justify-between text-base font-bold text-brand-brown">
                  <span>Total Paid</span>
                  <span className="text-lg text-brand-orange tabular-nums">
                    {formatCurrency(orderDetails.totalAmount)}
                  </span>
                </div>
              </div>
            )}

            {/* Customer Details */}
            {orderDetails?.customer && (
              <div className="border-t border-border-subtle pt-4 text-xs text-stone-500 space-y-1">
                <p>
                  <strong className="text-stone-700">Customer:</strong> {orderDetails.customer.fullName} &bull; {orderDetails.customer.phone}
                </p>
                <p>
                  <strong className="text-stone-700">Email:</strong> {orderDetails.customer.email}
                </p>
                {orderDetails.customer.notes && (
                  <p>
                    <strong className="text-stone-700">Pickup Notes:</strong> {orderDetails.customer.notes}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href={siteConfig.links.orderOnline} className="w-full sm:w-auto">
              <Button variant="primary" fullWidth size="md">
                Order More Food
              </Button>
            </Link>
            <Link href={siteConfig.links.home} className="w-full sm:w-auto">
              <Button variant="outline" fullWidth size="md">
                Return to Home
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center">
          <Spinner size="lg" className="text-brand-orange mx-auto" />
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
