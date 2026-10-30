"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";
import { Button } from "../ui/Button";
import { CartButton } from "../cart/CartButton";
import { cn } from "@/lib/utils";

export interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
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
        "fixed inset-x-0 top-0 z-50 w-full border-b border-stone-200/90 bg-white/95 backdrop-blur-md transition-colors shadow-xs",
        className
      )}
    >
      {/* Skip to Content Accessible Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-brand-orange text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg outline-none ring-2 ring-white"
      >
        Skip to main content
      </a>

      <Container size="wide">
        <div className="flex h-20 items-center justify-between">
          {/* Brand Logo - Bigger size without increasing header height */}
          <Link
            href="/"
            className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-full py-0.5 overflow-visible"
            aria-label={`${siteConfig.name} Home`}
          >
            <div className="relative h-16 w-36 sm:h-17 sm:w-44 md:h-18 md:w-52 shrink-0 transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/images/logo.png"
                alt="Finesse Touch Catering Official Logo"
                fill
                sizes="(max-width: 640px) 144px, 208px"
                className="object-contain object-left scale-110 sm:scale-120 origin-left"
                priority
              />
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

          {/* Action Area: Cart, CTA & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart Button */}
            <CartButton />

            {/* Quick Order Online CTA */}
            <div className="hidden sm:block">
              <Link href={siteConfig.links.orderOnline}>
                <Button size="sm" variant="primary">
                  Order Online
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle - Modern Animated Hamburger Icon */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden relative flex flex-col items-center justify-center h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-surface-muted hover:bg-brand-peach/30 border border-border-subtle text-stone-800 transition-all duration-300 shadow-sm active:scale-95 cursor-pointer"
            >
              <div className="w-4 h-3.5 flex flex-col justify-between items-center relative">
                <span
                  className={cn(
                    "w-4 h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out transform origin-center",
                    isMobileMenuOpen && "rotate-45 translate-y-[6px]"
                  )}
                />
                <span
                  className={cn(
                    "w-3 h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out self-end",
                    isMobileMenuOpen && "opacity-0 translate-x-1.5"
                  )}
                />
                <span
                  className={cn(
                    "w-4 h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out transform origin-center",
                    isMobileMenuOpen && "-rotate-45 -translate-y-[6px]"
                  )}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-nav"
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
