import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border-subtle bg-surface-muted text-stone-700">
      <Container size="wide" className="py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand & Mission Column */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 rounded overflow-hidden bg-white border border-border-subtle p-0.5">
                <Image
                  src="/images/logo.png"
                  alt="Finesse Touch Catering Logo"
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-brand-brown block">
                {siteConfig.name}
              </span>
            </Link>
            <p className="font-serif italic text-brand-orange text-sm">
              &ldquo;{siteConfig.tagline}&rdquo; &mdash; <span className="font-sans font-medium text-xs uppercase tracking-wider">{siteConfig.brandSubtagline}</span>
            </p>
            <p className="text-sm text-stone-600 max-w-md leading-relaxed">
              Authentic Nigerian culinary heritage, crafted with warmth, hospitality, and dedication.
              Serving Dallas-Fort Worth with memorable dining and bespoke catering.
            </p>
            <div className="pt-2 text-xs text-stone-600 space-y-1.5">
              <p className="flex items-start gap-2">
                <span className="font-semibold text-stone-800 shrink-0">Store Address:</span>
                <a
                  href={siteConfig.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-700 hover:text-brand-orange underline underline-offset-2 transition-colors"
                >
                  {siteConfig.location}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-semibold text-stone-800">Phone:</span>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                  className="hover:text-brand-orange transition-colors font-medium text-stone-700"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-semibold text-stone-800">Email:</span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-brand-orange transition-colors font-medium text-stone-700"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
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
                  Catering Services
                </Link>
              </li>
              <li>
                <Link href={siteConfig.links.about} className="hover:text-brand-orange transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href={siteConfig.links.contact} className="hover:text-brand-orange transition-colors">
                  Contact & Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Service & Operational Information */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
              Store & Pickup Hours
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Pickup orders are prepared fresh at our Dallas store. Full catering coordination is available for all event venues across the DFW metroplex.
            </p>
            <div className="pt-2">
              <a
                href={siteConfig.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-[11px] font-medium text-brand-orange bg-brand-peach/20 px-3 py-1.5 rounded-sm border border-brand-peach/40 hover:bg-brand-peach/30 transition-colors"
              >
                📍 1499 Regal Row suite #107 &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-stone-400">
            1499 Regal Row suite #107, Dallas, TX 75247
          </p>
        </div>
      </Container>
    </footer>
  );
}
