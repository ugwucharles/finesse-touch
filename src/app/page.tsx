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
    <main className="bg-[#FDFBF7]">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION WITH ON-SCROLL ANIMATION &
          2. PROMINENT APPETIZING FOOD IMAGE WITH "ORDER NOW" CTA
      ───────────────────────────────────────────────────────────── */}
      <HeroSection />

      {/* ─────────────────────────────────────────────────────────────
          3. QUICK GLIMPSE OF TOP 5 BEST MEALS (WITH "ADD TO CART")
      ───────────────────────────────────────────────────────────── */}
      <section id="best-meals" className="py-16 sm:py-20 bg-[#FDFBF7] scroll-mt-28">
        <Container size="wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
                Today&apos;s Signature Plates
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 mt-2 leading-tight">
                Top 5 Best Meals
              </h2>
              <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-lg leading-relaxed">
                Handcrafted daily in our Dallas kitchen. Tap &ldquo;Add to Cart&rdquo; to order for quick storefront pickup.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href={siteConfig.links.orderOnline}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-orange hover:text-brand-orange-hover border-b-2 border-brand-orange pb-1 transition-all"
              >
                <span>View Full Menu</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>

          <QuickMenuGlimpse />
        </Container>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. DEDICATED CATERING SECTION (NOT KITCHEN INTRO)
      ───────────────────────────────────────────────────────────── */}
      <section id="catering" className="py-20 sm:py-24 bg-[#F5EEE4] border-y border-stone-200/70 scroll-mt-28">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Catering Copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-brown text-brand-peach text-xs font-bold uppercase tracking-widest">
                Full-Service &bull; Drop-Off &bull; Party Trays
              </span>

              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900 leading-tight">
                Let Us Cater Your Special Occasion
              </h2>

              <p className="text-base sm:text-lg text-stone-700 leading-relaxed">
                From unforgettable weddings and milestone birthdays to corporate galas and family reunions,
                Finesse Touch Catering brings authentic Nigerian culinary craftsmanship and warm hospitality
                to your event table across Dallas-Fort Worth.
              </p>

              {/* Catering Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {[
                  { title: "Weddings & Galas", desc: "Plated multi-course service and elevated warm buffet presentation." },
                  { title: "Party Pans & Trays", desc: "Generous half and full pans ready for convenient drop-off or pickup." },
                  { title: "Live Food Stations", desc: "Interactive chef-attended stations for hot small chops, suya, and jollof." },
                  { title: "Corporate Luncheons", desc: "Reliable, beautifully packaged spreads for business meetings and events." },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-stone-200/80 shadow-xs space-y-1">
                    <p className="font-bold text-sm text-stone-900 flex items-center gap-2">
                      <span className="text-brand-orange">✦</span>
                      <span>{item.title}</span>
                    </p>
                    <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Call to action */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href={siteConfig.links.catering}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-orange text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-warm hover:bg-brand-orange-hover hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  Inquire About Catering &rarr;
                </Link>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-brand-brown border border-stone-300 text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-stone-50 transition-all duration-300"
                >
                  Call ({siteConfig.phoneDisplay})
                </a>
              </div>
            </div>

            {/* Catering Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-stone-200 bg-stone-900 group">
                <Image
                  src="/images/catering-banquet.jpg"
                  alt="Celebration banquet presentation by Finesse Touch Catering"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-brand-peach">
                    Dallas-Fort Worth Metroplex
                  </span>
                  <p className="font-serif text-lg font-bold leading-snug">
                    Extraordinary cuisine. Authentic warmth. Memorable moments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. ABOUT US SECTION (BRAND MISSION & NIGERIAN SOURCING)
      ───────────────────────────────────────────────────────────── */}
      <section id="about" className="py-20 sm:py-24 bg-brand-brown text-white relative overflow-hidden">
        <Container size="default">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-brand-peach/80">
              Our Mission &bull; Finesse Touch Catering
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
              A Bridge Back to Culture, Community &amp; Memory
            </h2>

            <p className="text-brand-peach/90 text-base sm:text-lg leading-relaxed">
              Our story began with a simple belief: <strong className="text-white">food carries memory</strong>.
              For many in the diaspora, the taste of home is more than a craving — it is a bridge to family,
              childhood, culture, and belonging. We created our kitchen to be that bridge.
            </p>

            <p className="text-brand-peach/75 text-sm sm:text-base leading-relaxed">
              Every ingredient we use is carefully sourced from Nigeria, ensuring that each dish carries the
              authenticity, richness, and soul of home cooking. From the aroma of jollof simmering slowly to the
              comfort of a perfectly spiced pepper soup, our meals echo recipes inspired by our mothers, aunties,
              and grandmas.
            </p>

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

      {/* ─────────────────────────────────────────────────────────────
          6. REVIEWS & TESTIMONIALS SECTION (RIGHT AFTER ABOUT US)
      ───────────────────────────────────────────────────────────── */}
      <ReviewsSection />

      {/* ─────────────────────────────────────────────────────────────
          7. VERIFIED CONTACT & DALLAS STOREFRONT LOCATION
      ───────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-20 sm:py-24 bg-white border-t border-stone-200">
        <Container size="default">
          <div className="text-center space-y-3 mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
              Storefront Pickup &bull; Dallas, Texas
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
              Visit Our Kitchen &amp; Storefront
            </h2>
            <p className="text-stone-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
              Convenient pickup on Regal Row in Dallas. Hot, authentic meals ready when you arrive.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {/* Address */}
            <a
              href={siteConfig.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-7 rounded-3xl border border-stone-200/80 bg-stone-50/70 text-center space-y-2.5 hover:border-brand-peach hover:shadow-md transition-all group"
            >
              <span className="text-3xl block">📍</span>
              <h3 className="font-serif text-base font-bold text-stone-900">Store Address</h3>
              <p className="text-xs sm:text-sm text-stone-600 whitespace-pre-line leading-relaxed group-hover:text-brand-orange transition-colors">
                1499 Regal Row suite #107<br />Dallas, TX 75247
              </p>
              <span className="inline-block text-[11px] font-semibold text-brand-orange">Get Directions &rarr;</span>
            </a>

            {/* Phone */}
            <a
              href={`tel:${siteConfig.phone}`}
              className="p-7 rounded-3xl border border-stone-200/80 bg-stone-50/70 text-center space-y-2.5 hover:border-brand-peach hover:shadow-md transition-all group"
            >
              <span className="text-3xl block">📞</span>
              <h3 className="font-serif text-base font-bold text-stone-900">Direct Phone</h3>
              <p className="text-xs sm:text-sm text-stone-600 font-semibold group-hover:text-brand-orange transition-colors">
                {siteConfig.phoneDisplay}
              </p>
              <p className="text-[11px] text-stone-400">Order pickup &amp; catering inquiries</p>
            </a>

            {/* Email */}
            <a
              href={`mailto:${siteConfig.email}`}
              className="p-7 rounded-3xl border border-stone-200/80 bg-stone-50/70 text-center space-y-2.5 hover:border-brand-peach hover:shadow-md transition-all group"
            >
              <span className="text-3xl block">✉️</span>
              <h3 className="font-serif text-base font-bold text-stone-900">Official Email</h3>
              <p className="text-xs sm:text-sm text-stone-600 break-all group-hover:text-brand-orange transition-colors">
                {siteConfig.email}
              </p>
              <p className="text-[11px] text-stone-400">Direct catering consultations</p>
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
}
