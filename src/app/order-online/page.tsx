import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Order Online (Pickup) | Finesse Touch Catering | Dallas, TX",
  description: `Order authentic Nigerian food online from Finesse Touch Catering for pickup at ${siteConfig.location}. Fresh jollof, tender proteins, traditional native soups, and sides.`,
};

export default function OrderOnlinePage() {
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
            Enjoy freshly cooked Nigerian dishes prepared daily in our Dallas kitchen. All online orders are prepared for pickup at our storefront location to ensure the highest quality, freshness, and authentic flavor.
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
                Payment processing is powered directly by Square. Orders are confirmed immediately upon placement.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={siteConfig.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm">
                  📍 Get Directions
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

        {/* Catalog Synchronization Status */}
        <div className="rounded-lg border border-border bg-surface p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-subtle my-8">
          <div className="h-14 w-14 rounded-full bg-brand-peach/30 border border-brand-peach/60 text-brand-brown flex items-center justify-center mx-auto text-2xl mb-4">
            🍲
          </div>
          <Badge variant="brown" size="sm" className="mb-3">
            Square Catalog Sync
          </Badge>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-3">
            Digital Menu Connecting to Square
          </h2>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed mb-6">
            Our real-time menu items, daily portions, and prices are managed directly through our restaurant&apos;s Square account. Digital ordering integration is currently being finalized. In the meantime, you can place your immediate pickup order or catering inquiry directly by phone or email.
          </p>

          <div className="p-4 rounded-md bg-surface-muted border border-border-subtle text-left text-xs text-stone-600 space-y-2 mb-6">
            <p className="font-semibold text-stone-800">
              How Pickup Ordering Works:
            </p>
            <ul className="space-y-1.5 list-disc pl-4 text-stone-600">
              <li>Choose your favorite dishes, portion sizes, and protein choices.</li>
              <li>Pay securely through Square checkout.</li>
              <li>Receive an instant order confirmation with estimated pickup ready time.</li>
              <li>Collect your fresh, hot meal at our store: <strong>{siteConfig.location}</strong>.</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="w-full sm:w-auto">
              <Button size="md" variant="primary" fullWidth className="sm:w-auto shadow-warm">
                Call Kitchen to Order: {siteConfig.phoneDisplay}
              </Button>
            </a>
            <Link href={siteConfig.links.contact} className="w-full sm:w-auto">
              <Button size="md" variant="outline" fullWidth className="sm:w-auto">
                Contact Kitchen
              </Button>
            </Link>
          </div>
        </div>

        {/* Future Category Layout Blueprint */}
        <div className="mt-14 pt-8 border-t border-border-subtle">
          <div className="text-center max-w-xl mx-auto mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-1">
              Menu Categories Preview
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-800">
              Upcoming Online Ordering Categories
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Categories will populate automatically from our verified Square Catalog.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded border border-border-subtle bg-surface/60 text-center">
              <p className="font-serif font-bold text-stone-800 text-sm">Rice Dishes</p>
              <p className="text-[11px] text-stone-500 mt-0.5">Jollof, Fried Rice & Native Rice</p>
            </div>
            <div className="p-4 rounded border border-border-subtle bg-surface/60 text-center">
              <p className="font-serif font-bold text-stone-800 text-sm">Traditional Soups</p>
              <p className="text-[11px] text-stone-500 mt-0.5">Slow-cooked with native herbs</p>
            </div>
            <div className="p-4 rounded border border-border-subtle bg-surface/60 text-center">
              <p className="font-serif font-bold text-stone-800 text-sm">Savory Proteins</p>
              <p className="text-[11px] text-stone-500 mt-0.5">Beef, Goat Meat, Fish & Poultry</p>
            </div>
            <div className="p-4 rounded border border-border-subtle bg-surface/60 text-center">
              <p className="font-serif font-bold text-stone-800 text-sm">Sides & Extras</p>
              <p className="text-[11px] text-stone-500 mt-0.5">Plantains, Swallows & Beverages</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
