"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export default function CheckoutCancelPage() {
  return (
    <div className="py-16 sm:py-24">
      <Container size="default">
        <div className="rounded-xl border border-border bg-surface p-8 sm:p-12 text-center max-w-lg mx-auto shadow-subtle space-y-5">
          <div className="w-16 h-16 rounded-full bg-status-warning-bg border border-status-warning-border text-status-warning-text mx-auto flex items-center justify-center text-3xl">
            ↩
          </div>

          <div className="space-y-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-status-warning-bg text-status-warning-text border border-status-warning-border">
              Payment Not Completed
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              Checkout Was Cancelled
            </h1>
            <p className="text-sm text-stone-600 leading-relaxed max-w-sm mx-auto">
              Your payment was cancelled and no charges were made. Your plate is still waiting in your cart whenever you are ready.
            </p>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/cart" className="w-full sm:w-auto">
              <Button variant="primary" fullWidth size="md">
                Return to Cart
              </Button>
            </Link>
            <Link href={siteConfig.links.orderOnline} className="w-full sm:w-auto">
              <Button variant="outline" fullWidth size="md">
                Browse Menu
              </Button>
            </Link>
          </div>

          <div className="border-t border-border-subtle pt-4 text-xs text-stone-400">
            Need help or prefer ordering by phone? Call us at{" "}
            <a
              href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
              className="text-brand-orange font-medium hover:underline"
            >
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
