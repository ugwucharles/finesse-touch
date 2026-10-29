"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";
import { Button } from "../ui/Button";

export interface HeaderProps {
  cartItemCount?: number;
  onCartClick?: () => void;
}

export function Header({ cartItemCount = 0, onCartClick }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Order Online", href: siteConfig.links.orderOnline },
    { label: "Catering", href: siteConfig.links.catering },
    { label: "About Us", href: siteConfig.links.about },
    { label: "Contact", href: siteConfig.links.contact },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85 transition-colors">
      <Container size="wide">
        <div className="flex h-20 items-center justify-between">
          {/* Brand Logo / Wordmark */}
          <Link
            href="/"
            className="flex flex-col text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded"
          >
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-brown group-hover:text-brand-orange transition-colors">
              {siteConfig.name}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-stone-500 font-medium">
              Dallas, Texas
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-stone-700 hover:text-brand-orange transition-colors relative py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Area: Cart Access & Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Cart Trigger Button */}
            <button
              type="button"
              onClick={onCartClick}
              aria-label={`Shopping Cart with ${cartItemCount} items`}
              className="relative inline-flex items-center justify-center p-2 rounded text-stone-700 hover:text-brand-orange hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
              {cartItemCount > 0 ? (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-orange text-[10px] font-bold text-white shadow-sm">
                  {cartItemCount}
                </span>
              ) : null}
            </button>

            {/* Quick Order Online CTA (Desktop) */}
            <div className="hidden sm:block">
              <Link href={siteConfig.links.orderOnline}>
                <Button size="sm" variant="primary">
                  Order Pickup
                </Button>
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center p-2 rounded text-stone-700 hover:text-brand-orange hover:bg-surface-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <nav
            className="md:hidden border-t border-border-subtle py-4 space-y-2"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 text-base font-medium text-stone-700 hover:bg-surface-muted hover:text-brand-orange rounded"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 px-3">
              <Link href={siteConfig.links.orderOnline} onClick={() => setIsMobileMenuOpen(false)}>
                <Button fullWidth size="md">
                  Order Pickup
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}
