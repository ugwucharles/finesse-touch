import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickMenuGlimpse } from "@/components/home/QuickMenuGlimpse";
import { ReviewsSection } from "@/components/home/ReviewsSection";

export default function HomePage() {
  return (
    <div className="bg-[#FDFBF7]">
      {/* 1. HERO SECTION (WITH ON SCROLL PARALLAX ANIMATION) */}
      <HeroSection />

      {/* 2. FEATURED MENU SECTION (HORIZONTALLY SCROLLED CAROUSEL) */}
      <section id="featured-menu" className="py-16 sm:py-20 bg-[#FDFBF7] scroll-mt-24 overflow-hidden">
        <Container size="wide">
          <QuickMenuGlimpse />
        </Container>
      </section>

      {/* 3. REDESIGNED SIGNATURE CATERING SECTION */}
      <section id="catering" className="py-20 sm:py-28 bg-[#F6EFE5] border-y border-stone-200/80 scroll-mt-24 relative overflow-hidden">
        <Container size="wide">
          {/* Header */}
          <div className="max-w-2xl mb-12 sm:mb-16 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
              Signature Event Catering
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900 leading-tight">
              Full Service Catering for Your Special Occasion
            </h2>
            <p className="text-stone-700 text-base sm:text-lg leading-relaxed">
              From elegant weddings and milestone celebrations to corporate galas and family reunions,
              we bring the warmth, soul, and authentic craftsmanship of Nigerian hospitality to your table
              across Dallas Fort Worth.
            </p>
          </div>

          {/* Grid Layout: Visual Showcase + Service Offerings */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Visual Image Showcase featuring 2 signature meals from The Catering Experience */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Meal 1: Party-Style Nigerian Jollof Rice */}
                <div className="relative aspect-[4/3] sm:aspect-[4/5] rounded-3xl overflow-hidden shadow-xl border border-stone-300/80 bg-stone-900 group">
                  <Image
                    src="/images/meals/party-jollof-rice.jpg"
                    alt="Party-Style Nigerian Jollof Rice from The Catering Experience by Finesse Touch Catering"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-peach">
                      The Catering Experience
                    </span>
                    <p className="font-serif text-base sm:text-lg font-bold leading-snug">
                      Party-Style Nigerian Jollof Rice
                    </p>
                  </div>
                </div>

                {/* Meal 2: Traditional Egusi Soup */}
                <div className="relative aspect-[4/3] sm:aspect-[4/5] rounded-3xl overflow-hidden shadow-xl border border-stone-300/80 bg-stone-900 group">
                  <Image
                    src="/images/meals/egusi-soup.jpg"
                    alt="Traditional Egusi Soup – Nigerian Melon Seed Stew from The Catering Experience by Finesse Touch Catering"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-peach">
                      The Catering Experience
                    </span>
                    <p className="font-serif text-base sm:text-lg font-bold leading-snug">
                      Traditional Egusi Soup
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Offerings */}
            <div className="lg:col-span-6 space-y-5">
              {[
                {
                  title: "Full Service Event Catering",
                  desc: "Complete dining coordination including plated service, elevated warm buffets, and dedicated professional on site culinary staff.",
                  icon: "✦",
                },
                {
                  title: "Party Pans and Trays",
                  desc: "Generous half and full pans of slow simmered Jollof rice, savory native soups, and spiced grilled proteins ready for drop off or pickup.",
                  icon: "✦",
                },
                {
                  title: "Interactive Live Stations",
                  desc: "Chef attended live stations preparing hot suya skewers, small chops, and traditional favorites right before your guests.",
                  icon: "✦",
                },
                {
                  title: "Corporate and Business Luncheons",
                  desc: "Punctual, beautifully packaged executive meals and buffet spreads designed to impress clients and team members.",
                  icon: "✦",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-stone-200/90 shadow-xs hover:border-brand-peach transition-all space-y-1.5"
                >
                  <h3 className="font-bold text-stone-900 text-base flex items-center gap-2">
                    <span className="text-brand-orange">{item.icon}</span>
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed pl-5">
                    {item.desc}
                  </p>
                </div>
              ))}

              {/* Action Buttons */}
              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href={siteConfig.links.catering}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-orange text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-warm hover:bg-brand-orange-hover hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <span>Inquire About Catering</span>
                  <span>&rarr;</span>
                </Link>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-stone-800 border border-stone-300 text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-stone-50 transition-all duration-300"
                >
                  Call ({siteConfig.phoneDisplay})
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. ABOUT US SECTION (BRAND MISSION) */}
      <section id="about" className="py-20 sm:py-28 bg-brand-brown text-white relative overflow-hidden">
        <Container size="default">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-brand-peach/80">
              Our Mission and Story
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
              Authentic Home-Style Flavors with Refined Presentation
            </h2>

            <p className="text-brand-peach/95 text-base sm:text-lg leading-relaxed">
              The Finesse Touch Catering is a premium Nigerian catering brand delivering authentic, home-style flavors with refined presentation. We specialize in expertly prepared traditional Nigerian dishes made from carefully sourced ingredients, crafted to evoke the warmth of home while meeting modern standards of excellence.
            </p>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              From convenient take-out meals to intimate gatherings, private events and large celebrations, every order is handled with professionalism, precision, and care. Known for reliability, exceptional taste, and food that feels like home, we proudly serve clients seeking memorable Nigerian dining experiences.
            </p>

            <div className="p-6 rounded-2xl bg-white/5 border border-brand-peach/20 max-w-2xl mx-auto shadow-inner">
              <p className="font-serif italic text-base sm:text-xl text-brand-peach font-medium">
                &ldquo;Our mission is simple: exceptional food, consistent quality, and memorable experiences that keep our clients returning.&rdquo;
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href={siteConfig.links.about}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-orange text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-orange-hover transition-all shadow-warm"
              >
                Read Our Story &rarr;
              </Link>
              <Link
                href={siteConfig.links.orderOnline}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-brand-peach/40 text-brand-peach text-xs font-semibold uppercase tracking-wider hover:bg-white/10 transition-all"
              >
                Order for Pickup
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. GUEST REVIEWS AND TESTIMONIALS (RIGHT AFTER ABOUT US) */}
      <ReviewsSection />

      {/* 6. VERIFIED CONTACT AND STOREFRONT LOCATION */}
      <section id="contact" className="py-12 sm:py-16 bg-white border-t border-stone-200">
        <Container size="default">
          <div className="text-center space-y-2 mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
              Storefront Pickup in Dallas Texas
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              Visit Our Kitchen and Storefront
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
              Convenient pickup on Regal Row in Dallas. Hot, authentic meals ready when you arrive.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 max-w-5xl mx-auto items-stretch">
            {/* Single Consolidated Contact Box (Address, Phone, Email) */}
            <div className="lg:col-span-5 rounded-3xl border border-stone-200/90 bg-stone-50/70 p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs">
              <div className="space-y-4">
                {/* Address */}
                <a
                  href={siteConfig.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 group"
                >
                  <span className="w-10 h-10 rounded-full bg-brand-peach/30 text-brand-brown flex items-center justify-center text-lg shrink-0">
                    📍
                  </span>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-stone-900">Store Address</h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-snug group-hover:text-brand-orange transition-colors">
                      {siteConfig.location}
                    </p>
                  </div>
                </a>

                <div className="border-t border-stone-200/70" />

                {/* Phone */}
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-start gap-3.5 group"
                >
                  <span className="w-10 h-10 rounded-full bg-brand-peach/30 text-brand-brown flex items-center justify-center text-lg shrink-0">
                    📞
                  </span>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-stone-900">Direct Phone</h3>
                    <p className="text-xs sm:text-sm text-stone-700 font-semibold group-hover:text-brand-orange transition-colors">
                      {siteConfig.phoneDisplay}
                    </p>
                    <p className="text-[11px] text-stone-600">Order pickup and catering inquiries</p>
                  </div>
                </a>

                <div className="border-t border-stone-200/70" />

                {/* Email */}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3.5 group"
                >
                  <span className="w-10 h-10 rounded-full bg-brand-peach/30 text-brand-brown flex items-center justify-center text-lg shrink-0">
                    ✉️
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif text-sm font-bold text-stone-900">Official Email</h3>
                    <p className="text-xs sm:text-sm text-stone-600 break-all group-hover:text-brand-orange transition-colors">
                      {siteConfig.email}
                    </p>
                    <p className="text-[11px] text-stone-600">Direct catering consultations</p>
                  </div>
                </a>
                <div className="border-t border-stone-200/70" />

                {/* Hours */}
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-brand-peach/30 text-brand-brown flex items-center justify-center text-lg shrink-0">
                    🕒
                  </span>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-stone-900">Store Hours</h3>
                    <p className="text-xs sm:text-sm text-stone-700 font-semibold">
                      Tue – Sat: 11:00 AM – 5:30 PM
                    </p>
                    <p className="text-[11px] text-stone-600">Sunday &amp; Monday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <a
                  href={siteConfig.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-orange text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-orange-hover transition-colors shadow-xs"
                >
                  <span>Get Directions</span>
                  <span>&rarr;</span>
                </a>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-stone-800 border border-stone-300 text-xs font-semibold uppercase tracking-wider hover:bg-stone-100 transition-colors"
                >
                  Call Kitchen
                </a>
              </div>
            </div>

            {/* Interactive Store Map Widget */}
            <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-stone-200/90 bg-stone-100 shadow-xs min-h-[260px] sm:min-h-[300px] relative">
              <iframe
                title="Finesse Touch Catering Storefront Map — 1499 Regal Row suite #107, Dallas, TX 75247"
                src="https://www.google.com/maps?q=1499+Regal+Row+suite+%23107,+Dallas,+TX+75247&output=embed"
                className="w-full h-full min-h-[260px] sm:min-h-[300px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
