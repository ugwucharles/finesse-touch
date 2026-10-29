import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border-subtle bg-surface-muted text-stone-700">
      <Container size="wide" className="py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand & Location Column */}
          <div className="md:col-span-2 space-y-4">
            <span className="font-serif text-2xl font-bold tracking-tight text-brand-brown block">
              {siteConfig.name}
            </span>
            <p className="text-sm text-stone-600 max-w-md leading-relaxed">
              Authentic Nigerian cuisine crafted with passion, warmth, and culinary excellence.
              Proudly serving the Dallas-Fort Worth metroplex.
            </p>
            <div className="text-xs text-stone-500 space-y-1">
              <p className="font-medium text-stone-700">Location:</p>
              <p>{siteConfig.location}</p>
              {/* Business hours and contact details will be populated when verified in later phases */}
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-brand-orange transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href={siteConfig.links.orderOnline} className="hover:text-brand-orange transition-colors">
                  Order Online (Pickup)
                </Link>
              </li>
              <li>
                <Link href={siteConfig.links.catering} className="hover:text-brand-orange transition-colors">
                  Catering Packages
                </Link>
              </li>
              <li>
                <Link href={siteConfig.links.about} className="hover:text-brand-orange transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href={siteConfig.links.contact} className="hover:text-brand-orange transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Service & Operational Note */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
              Ordering & Pickup
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              All online orders are fulfilled via pickup and processed directly through our secure Square checkout.
            </p>
            <div className="pt-2">
              <span className="inline-block text-[11px] font-medium text-brand-orange bg-brand-peach/20 px-2.5 py-1 rounded-sm border border-brand-peach/40">
                Dallas, TX Pickup
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-stone-400">Privacy Policy (Upcoming)</span>
            <span className="text-stone-400">Terms of Service (Upcoming)</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
