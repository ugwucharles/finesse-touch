/**
 * MenuEmptyState — shown when Square is configured but returns no items.
 */
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { UtensilsIcon } from "@/components/ui/Icons";

export function MenuEmptyState() {
  return (
    <div className="rounded-xl border border-border bg-surface p-10 sm:p-16 text-center max-w-2xl mx-auto shadow-subtle">
      <div className="w-16 h-16 rounded-full bg-brand-peach/30 text-brand-orange mx-auto flex items-center justify-center mb-4">
        <UtensilsIcon className="w-8 h-8" />
      </div>
      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-3">
        Menu Coming Soon
      </h2>
      <p className="text-sm sm:text-base text-stone-500 leading-relaxed mb-6">
        Our menu items are being finalized in our kitchen management system.
        Please check back shortly or contact us directly to place your order.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>
          <Button variant="primary" size="md">
            Call to Order: {siteConfig.phoneDisplay}
          </Button>
        </a>
        <Link href={siteConfig.links.contact}>
          <Button variant="outline" size="md">
            Contact Us
          </Button>
        </Link>
      </div>
    </div>
  );
}
