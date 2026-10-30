"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function HeroSection() {
  const heroBgRef = useRef<HTMLDivElement>(null);

  // Parallax on-scroll animation matching 5sensescuisine
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          const currentY = window.scrollY;
          if (heroBgRef.current && currentY <= 1200) {
            const translateY = currentY * 0.32;
            const scale = 1 + currentY * 0.0002;
            heroBgRef.current.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
          }
          ticking = false;
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative">
      {/* 1. HERO BANNER WITH ON-SCROLL PARALLAX ANIMATION */}
      <section className="relative min-h-[520px] md:min-h-[580px] lg:min-h-[640px] bg-[#12100E] text-white overflow-hidden flex items-center">
        {/* Animated Parallax Background Food Image */}
        <div
          ref={heroBgRef}
          className="absolute inset-0 transition-transform duration-75 ease-out opacity-65 will-change-transform"
        >
          <Image
            src="/images/hero-jollof.jpg"
            alt="Authentic Nigerian food — Finesse Touch Catering, Dallas TX"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#12100E] via-[#12100E]/70 to-[#12100E]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />

        {/* Hero Content */}
        <Container size="wide" className="relative z-10 py-24 sm:py-32">
          <div className="max-w-2xl space-y-6">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-xs font-semibold tracking-wider backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
              <span>Dallas, Texas · Authentic Nigerian Catering &amp; Pickup</span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-white drop-shadow-md">
              Welcome Home. <br />
              <span className="italic font-normal text-brand-peach">
                We Saved You a Plate.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/85 font-medium leading-relaxed max-w-xl">
              Authentic slow-simmered jollof rice, hearty native soups, and cherished family recipes
              sourced directly from Nigeria — prepared fresh daily in Dallas.
            </p>

            {/* Service Tags */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-white/90">
              <span className="flex items-center gap-1.5">
                <span className="text-brand-orange">✦</span> Storefront Pickup
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-brand-orange">✦</span> Event Catering
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-brand-orange">✦</span> Party Trays &amp; Pans
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href="#best-meals"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-orange text-white text-sm font-bold uppercase tracking-wider shadow-warm hover:bg-brand-orange-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                Order Now
              </Link>
              <Link
                href="#catering"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white text-sm font-semibold uppercase tracking-wider border border-white/30 hover:bg-white/20 hover:scale-[1.02] active:scale-[0.98] backdrop-blur-sm transition-all duration-300"
              >
                Explore Catering
              </Link>
            </div>
          </div>
        </Container>

        {/* Bottom subtle gradient fade */}
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#FDFBF7] to-transparent" />
      </section>

      {/* 2. PROMINENT APPETIZING FOOD SHOWCASE (Right under the hero section) */}
      <section className="relative -mt-10 sm:-mt-14 z-20 px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-stone-200/80 bg-white group">
            {/* Large appetizing food image */}
            <div className="relative h-72 sm:h-96 md:h-[420px] w-full overflow-hidden bg-stone-900">
              <Image
                src="/images/hero-jollof.jpg"
                alt="Appetizing Nigerian food presentation at Finesse Touch Catering"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

              {/* Top Badge */}
              <div className="absolute top-5 left-5 sm:top-6 sm:left-6">
                <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-orange text-white shadow-md">
                  Fresh Daily From Our Kitchen
                </span>
              </div>

              {/* Content overlay & prominent "Order Now" button */}
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col md:flex-row md:items-end justify-between gap-5 text-white">
                <div className="max-w-xl space-y-2">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-peach">
                    Authentic Lagos &bull; Prepared in Dallas
                  </p>
                  <h2 className="font-serif text-2xl sm:text-4xl font-bold leading-tight text-white drop-shadow">
                    Handcrafted Nigerian Cuisine Ready for Pickup
                  </h2>
                  <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-lg">
                    Slow-simmered jollof rice, rich egusi soup, tender braised meats, and crispy dodo. Order in seconds below or select from our daily favorites.
                  </p>
                </div>

                <div className="shrink-0">
                  <Link
                    href="#best-meals"
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-brand-orange text-white text-xs sm:text-sm font-black uppercase tracking-[0.16em] hover:bg-brand-orange-hover hover:scale-105 active:scale-95 shadow-warm transition-all duration-300"
                  >
                    <span>Order Now</span>
                    <span className="text-base">&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
