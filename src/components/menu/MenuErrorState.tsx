/**
 * MenuErrorState — shown when Square is configured but the API call fails.
 * Never exposes internal error details.
 */
import React from "react";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

interface MenuErrorStateProps {
  message?: string;
}

export function MenuErrorState({ message }: MenuErrorStateProps) {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <Alert variant="error">
        <strong>Menu temporarily unavailable.</strong>{" "}
        {message ??
          "We were unable to load the menu at this time. Please try again shortly or contact us directly."}
      </Alert>

      <div className="rounded-xl border border-border bg-surface p-8 text-center shadow-subtle">
        <h2 className="font-serif text-xl font-bold text-stone-900 mb-2">
          Order by Phone
        </h2>
        <p className="text-sm text-stone-500 mb-5">
          Our kitchen is open. Call us directly to place your pickup order.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>
            <Button variant="primary" size="md">
              {siteConfig.phoneDisplay}
            </Button>
          </a>
          <Link href={siteConfig.links.contact}>
            <Button variant="outline" size="md">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
