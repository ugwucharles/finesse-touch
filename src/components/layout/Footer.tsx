import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";
import { LocationIcon } from "@/components/ui/Icons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border-subtle bg-surface-muted text-stone-700">
      <Container size="wide" className="py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand & Mission Column */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block" aria-label={`${siteConfig.name} Home`}>
              <Image
                src="/images/logo.png"
                alt="Finesse Touch Catering Logo"
                width={240}
                height={75}
                sizes="(max-width: 640px) 208px, 240px"
                className="h-16 sm:h-[72px] w-auto object-contain object-left"
              />
            </Link>
            <p className="text-sm text-stone-600 max-w-md leading-relaxed">
              Authentic Nigerian culinary heritage, crafted with warmth, hospitality, and dedication.
              Serving Dallas Fort Worth with memorable dining and bespoke catering.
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
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
              Navigation
            </h3>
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
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
              Store & Pickup Hours
            </h3>
            <div className="text-xs text-stone-600 leading-relaxed space-y-1">
              <p className="font-semibold text-stone-800">Tue – Sat: 11:00 AM – 5:30 PM</p>
              <p className="text-stone-500">Sunday &amp; Monday: Closed</p>
              <p className="text-[11px] text-stone-500 pt-1">
                Pickup orders are prepared fresh at our Dallas store. Full catering coordination is available for all event venues across the DFW metroplex.
              </p>
            </div>
            <div className="pt-2">
              <a
                href={siteConfig.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-brand-orange bg-brand-peach/20 px-3 py-1.5 rounded-sm border border-brand-peach/40 hover:bg-brand-peach/30 transition-colors"
              >
                <LocationIcon className="w-3.5 h-3.5" />
                <span>1499 Regal Row suite #107 &rarr;</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-stone-600">
            1499 Regal Row suite #107, Dallas, TX 75247
          </p>
        </div>
      </Container>
    </footer>
  );
}
