"use client";

import React, { useState, useEffect } from "react";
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
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        "fixed inset-x-0 top-0 z-50 w-full overflow-hidden border-b backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 ease-out",
        isScrolled
          ? "bg-gradient-to-r from-[#9E3B00]/85 via-[#CC4E00]/80 to-[#8F3500]/85 border-white/25 shadow-[0_10px_32px_rgba(140,50,0,0.38)]"
          : "bg-gradient-to-r from-[#B34400]/75 via-[#CC4E00]/70 to-[#9E3B00]/75 border-white/20 shadow-[0_6px_24px_rgba(179,68,0,0.28)]",
        className
      )}
    >
      {/* Glassmorphic Morphing Ambient Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-header-morph absolute -left-10 -top-10 h-36 w-72 bg-gradient-to-br from-[#FF9E5E]/45 via-[#CC4E00]/30 to-transparent blur-2xl" />
        <div
          className="animate-header-morph absolute right-1/4 -bottom-12 h-36 w-80 bg-gradient-to-tr from-[#75371F]/50 via-[#B34400]/35 to-[#F9C7B0]/25 blur-2xl"
          style={{ animationDelay: "-4s" }}
        />
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </div>

      {/* Skip to Content Accessible Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-white text-brand-orange text-xs font-bold uppercase tracking-wider rounded-full shadow-lg outline-none ring-2 ring-white"
      >
        Skip to main content
      </a>

      <Container size="wide" className="relative z-10">
        <div className="flex h-20 items-center justify-between">
          {/* Brand Logo - Fits inside h-20 header without changing header height */}
          <Link
            href="/"
            className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md py-1 shrink-0"
            aria-label={`${siteConfig.name} Home`}
          >
            <Image
              src="/images/logo.png"
              alt="Finesse Touch Catering Official Logo"
              width={224}
              height={70}
              sizes="(max-width: 640px) 180px, 224px"
              className="h-14 sm:h-16 w-auto object-contain object-left drop-shadow-[0_1px_10px_rgba(255,245,235,0.45)] transition-transform duration-200 group-hover:scale-[1.03]"
              priority
            />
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
                    "text-sm font-medium transition-colors relative py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm",
                    active
                      ? "text-white font-bold drop-shadow-xs"
                      : "text-white/90 hover:text-white"
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Area: Cart, CTA & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart Button */}
            <CartButton className="text-white hover:text-white hover:bg-white/15 focus-visible:ring-white" />

            {/* Quick Order Online CTA */}
            <div className="hidden sm:block">
              <Link href={siteConfig.links.orderOnline}>
                <Button
                  size="sm"
                  variant="primary"
                  className="bg-[#7A2900]/85 hover:bg-[#5E1F00] text-white border border-white/30 shadow-[0_4px_14px_rgba(0,0,0,0.22)] backdrop-blur-md font-semibold"
                >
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
              className="md:hidden relative flex flex-col items-center justify-center h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white backdrop-blur-md transition-all duration-300 shadow-sm active:scale-95 cursor-pointer"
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
            className="md:hidden border-t border-white/20 py-4 space-y-2"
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
                    "block px-3 py-2.5 text-base font-medium rounded-lg transition-colors",
                    active
                      ? "bg-white/20 text-white font-semibold"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 px-3">
              <Link href={siteConfig.links.orderOnline} onClick={() => setIsMobileMenuOpen(false)}>
                <Button
                  fullWidth
                  size="md"
                  className="bg-[#7A2900]/90 hover:bg-[#5E1F00] text-white border border-white/30"
                >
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
