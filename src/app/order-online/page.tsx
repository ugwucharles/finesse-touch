/**
 * /order-online — Async Server Component
 *
 * Fetches the Square catalog server-side and renders the appropriate state:
 *  - not_configured: dev setup instructions
 *  - error: graceful error fallback with phone CTA
 *  - empty: "menu coming soon" with phone CTA
 *  - ok: full categorized menu grid
 */

import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getMenuCatalog } from "@/lib/square-catalog";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MenuGrid } from "@/components/menu/MenuGrid";
import { MenuEmptyState } from "@/components/menu/MenuEmptyState";
import { MenuErrorState } from "@/components/menu/MenuErrorState";
import { MenuNotConfigured } from "@/components/menu/MenuNotConfigured";

export const revalidate = 3600; // Revalidate page every hour

export const metadata: Metadata = {
  title: "Order Online (Pickup) | Finesse Touch Catering | Dallas, TX",
  description: `Order authentic Nigerian food online from Finesse Touch Catering for pickup at ${siteConfig.location}. Fresh jollof, tender proteins, traditional native soups, and sides.`,
};

export default async function OrderOnlinePage() {
  const catalogState = await getMenuCatalog();

  return (
    <div className="py-8 sm:py-12">
      <Container size="wide">
        {/* Page Header */}
        <div className="max-w-3xl space-y-4 mb-8">
          <Badge variant="orange" size="sm">
            Pickup Location: Dallas, TX
          </Badge>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-brown">
            Order Online for Pickup
          </h1>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            Enjoy freshly cooked Nigerian dishes prepared daily in our Dallas kitchen. All
            online orders are prepared for pickup at our storefront location to ensure the
            highest quality, freshness, and authentic flavor.
          </p>
        </div>

        {/* Fulfillment Information Banner */}
        <div className="mb-10">
          <div className="rounded-lg border border-border bg-surface p-5 sm:p-6 shadow-subtle flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-orange">
                Pickup Storefront Location
              </span>
              <p className="text-base font-semibold text-stone-900">
                {siteConfig.location}
              </p>
              <p className="text-xs text-stone-500">
                Payment processing is powered directly by Square. Orders are confirmed
                immediately upon placement.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={siteConfig.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm">
                  Get Directions
                </Button>
              </a>
              <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>
                <Button variant="primary" size="sm">
                  Call: {siteConfig.phoneDisplay}
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Menu content — switches on catalog state */}
        {catalogState.status === "not_configured" && <MenuNotConfigured />}

        {catalogState.status === "error" && (
          <MenuErrorState message={catalogState.message} />
        )}

        {catalogState.status === "empty" && <MenuEmptyState />}

        {catalogState.status === "ok" && (
          <>
            {/* Menu freshness note */}
            <p className="text-xs text-stone-400 mb-8 text-right">
              Menu last updated:{" "}
              {new Date(catalogState.data.fetchedAt).toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </p>
            <MenuGrid data={catalogState.data} />
          </>
        )}

        {/* Bottom CTA — always visible */}
        <div className="mt-14 pt-8 border-t border-border-subtle">
          <div className="rounded-lg bg-brand-brown text-white p-8 sm:p-10 text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-2">
              Need Help with Your Order?
            </h2>
            <p className="text-brand-peach/80 text-sm sm:text-base mb-6 max-w-lg mx-auto">
              Our team is happy to help you choose the right dishes, portion sizes, and
              proteins. Call the kitchen or send us a message.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>
                <Button
                  size="md"
                  className="bg-brand-orange hover:bg-brand-orange/90 text-white shadow-warm w-full sm:w-auto"
                >
                  Call Kitchen: {siteConfig.phoneDisplay}
                </Button>
              </a>
              <Link href={siteConfig.links.contact}>
                <Button
                  size="md"
                  variant="outline"
                  className="border-brand-peach/40 text-brand-peach hover:bg-white/10 w-full sm:w-auto"
                >
                  Message Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
