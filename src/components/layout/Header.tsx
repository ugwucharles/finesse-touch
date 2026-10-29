"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";

export interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Order Online", href: siteConfig.links.orderOnline },
    { label: "Catering", href: siteConfig.links.catering },
    { label: "About Us", href: siteConfig.links.about },
    { label: "Contact", href: siteConfig.links.contact },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-border-subtle bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/90 transition-colors shadow-subtle",
        className
      )}
    >
      <Container size="wide">
        <div className="flex h-20 items-center justify-between">
          {/* Brand Logo & Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
          >
            <div className="relative h-12 w-12 shrink-0 rounded overflow-hidden bg-white border border-border-subtle p-0.5">
              <Image
                src="/images/logo.png"
                alt="Finesse Touch Catering Official Logo"
                fill
                sizes="48px"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-brand-brown group-hover:text-brand-orange transition-colors">
                {siteConfig.name}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-stone-500 font-medium">
                Dallas, TX &bull; Authentic Nigerian
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors relative py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm",
                    active
                      ? "text-brand-orange font-semibold"
                      : "text-stone-700 hover:text-brand-orange"
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Area: CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Quick Order Online CTA */}
            <div className="hidden sm:block">
              <Link href={siteConfig.links.orderOnline}>
                <Button size="sm" variant="primary">
                  Order Online
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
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
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "block px-3 py-2.5 text-base font-medium rounded transition-colors",
                    active
                      ? "bg-brand-peach/20 text-brand-orange font-semibold"
                      : "text-stone-700 hover:bg-surface-muted hover:text-brand-orange"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 px-3">
              <Link href={siteConfig.links.orderOnline} onClick={() => setIsMobileMenuOpen(false)}>
                <Button fullWidth size="md">
                  Order Online (Pickup)
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}
