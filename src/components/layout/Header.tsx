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
  const [isOverDarkHero, setIsOverDarkHero] = useState(true);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const useLightText = isHome && isOverDarkHero;

  // Lock body scroll when mobile navigation menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Close mobile navigation on Escape key press or window resize to desktop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobileMenuOpen]);

  // Auto-close mobile menu on route navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const preventPinch = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        e.preventDefault();
      }
    };
    const preventGesture = (e: Event) => {
      e.preventDefault();
    };
    const preventWheelZoom = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
      }
    };

    document.addEventListener("touchmove", preventPinch, { passive: false });
    document.addEventListener("gesturestart", preventGesture, { passive: false } as AddEventListenerOptions);
    document.addEventListener("gesturechange", preventGesture, { passive: false } as AddEventListenerOptions);
    document.addEventListener("wheel", preventWheelZoom, { passive: false });

    return () => {
      document.removeEventListener("touchmove", preventPinch);
      document.removeEventListener("gesturestart", preventGesture);
      document.removeEventListener("gesturechange", preventGesture);
      document.removeEventListener("wheel", preventWheelZoom);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 4);
      setIsOverDarkHero(y < 480);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keep mobile browser status bar (time & battery) solid and synced with current section
  useEffect(() => {
    const color = useLightText ? "#12100E" : "#FDFBF7";
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", color);
  }, [useLightText]);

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
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 w-full bg-transparent border-0 shadow-none transition-all duration-300",
          className
        )}
      >
        {/* Top Shield Layer: solid header background with zero blur hanging below the header */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 -top-24 transition-all duration-300",
            isMobileMenuOpen ? "bottom-0 shadow-2xl" : "bottom-3 sm:bottom-2",
            useLightText ? "bg-[#12100E]" : "bg-[#FDFBF7]",
            isScrolled || isMobileMenuOpen ? "opacity-100" : "opacity-0"
          )}
        />

        {/* Skip to Content Accessible Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-brand-orange text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg outline-none ring-2 ring-white"
        >
          Skip to main content
        </a>

        <Container size="wide" className="relative z-10">
          <div className="flex h-20 items-center justify-between">
            {/* Brand Logo - Fits inside h-20 header without changing header height */}
            <Link
              href="/"
              className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md py-1 shrink-0"
              aria-label={`${siteConfig.name} Home`}
            >
              <Image
                src="/images/logo.png"
                alt="Finesse Touch Catering Official Logo"
                width={224}
                height={70}
                sizes="(max-width: 640px) 180px, 224px"
                className={cn(
                  "h-14 sm:h-16 w-auto object-contain object-left transition-all duration-300 group-hover:scale-[1.03]",
                  useLightText && "brightness-0 invert drop-shadow-sm"
                )}
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-7" aria-label="Main navigation">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-sm font-medium transition-colors relative py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm",
                      useLightText
                        ? active
                          ? "text-brand-peach font-semibold"
                          : "text-white/90 hover:text-white"
                        : active
                          ? "text-brand-orange font-semibold"
                          : "text-stone-800 hover:text-brand-orange"
                    )}
                  >
                    {link.label}
                    {active && (
                      <span
                        className={cn(
                          "absolute bottom-0 left-0 right-0 h-0.5 rounded-full",
                          useLightText ? "bg-brand-peach" : "bg-brand-orange"
                        )}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Action Area: Cart, CTA & Mobile Toggle */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Cart Button */}
              <CartButton
                className={
                  useLightText
                    ? "text-white hover:text-brand-peach hover:bg-white/10"
                    : "text-stone-800 hover:text-brand-orange hover:bg-stone-900/5"
                }
              />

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
                className={cn(
                  "md:hidden relative flex flex-col items-center justify-center h-10 w-10 sm:h-11 sm:w-11 rounded-full transition-all duration-300 shadow-sm active:scale-95 cursor-pointer",
                  useLightText
                    ? "bg-white/10 hover:bg-white/20 border border-white/25 text-white backdrop-blur-sm"
                    : "bg-stone-900/5 hover:bg-brand-peach/30 border border-stone-300/60 text-stone-800 backdrop-blur-sm"
                )}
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
              className={cn(
                "md:hidden py-4 pb-6 space-y-2 border-t transition-all duration-200 animate-in fade-in slide-in-from-top-1",
                useLightText ? "border-white/10" : "border-stone-200/80"
              )}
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
                      useLightText
                        ? active
                          ? "bg-white/15 text-brand-peach font-semibold"
                          : "text-white/90 hover:bg-white/10 hover:text-white"
                        : active
                          ? "bg-brand-peach/20 text-brand-orange font-semibold"
                          : "text-stone-800 hover:bg-stone-900/5 hover:text-brand-orange"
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

      {/* Blurred background page overlay when mobile navbar is open */}
      {isMobileMenuOpen && (
        <div
          role="presentation"
          aria-hidden="true"
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-stone-950/60 backdrop-blur-md md:hidden transition-all duration-300 animate-in fade-in"
        />
      )}

      {/* Top offset spacer for non-hero routes so page headers sit below the fixed nav */}
      {!isHome && <div className="h-20 shrink-0" aria-hidden="true" />}
    </>
  );
}
