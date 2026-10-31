"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function HeroSection() {
  const heroBgRef = useRef<HTMLDivElement>(null);

  // Parallax on scroll animation matching 5sensescuisine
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
      {/* HERO BANNER WITH ON SCROLL PARALLAX ANIMATION */}
      <section className="relative min-h-[580px] md:min-h-[640px] lg:min-h-[700px] bg-[#12100E] text-white overflow-hidden flex items-center">
        {/* Animated Parallax Background Food Image */}
        <div
          ref={heroBgRef}
          className="absolute inset-0 transition-transform duration-75 ease-out opacity-65 will-change-transform"
        >
          <Image
            src="/images/hero-jollof.jpg"
            alt="Authentic Nigerian food, Finesse Touch Catering, Dallas TX"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#12100E] via-[#12100E]/70 to-[#12100E]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />

        {/* Hero Content (padded at top so header contents sit cleanly inside the hero) */}
        <Container size="wide" className="relative z-10 pt-32 pb-20 sm:pt-36 sm:pb-28">
          <div className="max-w-2xl space-y-6">
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-white drop-shadow-md">
              Welcome Home. <br />
              <span className="italic font-normal text-brand-peach">
                We Saved You a Plate.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/85 font-medium leading-relaxed max-w-xl">
              Authentic slow simmered jollof rice, hearty native soups, and cherished family recipes
              sourced directly from Nigeria, prepared fresh daily in Dallas.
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
                href="#featured-menu"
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
    </div>
  );
}
