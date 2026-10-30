import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { QuickMenuGlimpse } from "@/components/home/QuickMenuGlimpse";
import { FeaturedMealsSection } from "@/components/home/FeaturedMealsSection";

export default function HomePage() {
  return (
    <main>

      {/* ─────────────────────────────────────────── 1. HERO ─── */}
      <section className="relative min-h-[82vh] flex items-center overflow-hidden bg-[#0D0B09]">
        {/* Full-bleed food background image */}
        <Image
          src="/images/hero-jollof.jpg"
          alt="Authentic Nigerian food — Finesse Touch Catering, Dallas TX"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50"
        />

        {/* Gradient overlay — bottom-heavy so text pops */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <Container size="wide" className="relative z-10 py-20 sm:py-28">
          <div className="max-w-2xl space-y-6">
            {/* Location pill */}
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs font-semibold tracking-wider backdrop-blur-sm">
              📍 Dallas, Texas · Authentic Nigerian Cuisine
            </span>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] text-white">
              Welcome Home.{" "}
              <em className="not-italic text-brand-peach">
                We Saved You a Plate.
              </em>
            </h1>

            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
              Fresh jollof, slow-cooked native soups, and recipes from our mothers and grandmas —
              brought right to you in Dallas.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href={siteConfig.links.orderOnline}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-brand-orange text-white text-base font-bold shadow-lg hover:bg-brand-orange/90 active:scale-95 transition-all"
              >
                Order Now
              </Link>
              <Link
                href={siteConfig.links.catering}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white/10 text-white text-base font-semibold border border-white/25 hover:bg-white/20 backdrop-blur-sm transition-all"
              >
                Explore Catering
              </Link>
            </div>
          </div>
        </Container>

        {/* Bottom fade into page bg */}
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#FDFBF7] to-transparent" />
      </section>


      {/* ─────────────────────────── 2. TOP 5 QUICK MENU GLIMPSE ─── */}
      <section className="py-16 sm:py-20 bg-[#FDFBF7]">
        <Container size="wide">
          {/* Section header */}
          <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-brand-orange">
              Fresh From Our Kitchen
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
              Today&apos;s Best Plates
            </h2>
            <p className="text-sm sm:text-base text-stone-500 leading-relaxed">
              Pick your favourite — add it straight to your cart for quick pickup.
            </p>
          </div>

          <QuickMenuGlimpse />
        </Container>
      </section>


      {/* ─────────────────────────── 3. KITCHEN INTRODUCTION ─── */}
      <section className="py-16 sm:py-20 bg-white border-y border-stone-100">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-stone-100">
              <Image
                src="/images/catering-banquet.jpg"
                alt="Finesse Touch catering kitchen and banquet spread"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2.5 shadow-md">
                <p className="text-xs font-semibold text-brand-brown uppercase tracking-wider">Sourced in Nigeria</p>
                <p className="text-xs text-stone-500 mt-0.5">Every ingredient, every plate</p>
              </div>
            </div>

            {/* Text */}
            <div className="space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-brand-orange">
                Our Kitchen
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-snug">
                A Kitchen Built on Memory & Tradition
              </h2>
              <p className="text-stone-600 leading-relaxed">
                Every dish that leaves our kitchen carries the warmth of Nigerian home cooking. We source our
                spices, peppers, and staples directly from Nigeria — because authenticity starts long before
                the pot ever touches heat.
              </p>
              <ul className="space-y-3">
                {[
                  { emoji: "🌶️", text: "Authentic spices imported from Nigeria" },
                  { emoji: "🍲", text: "Slow-cooked native soups and stews" },
                  { emoji: "🍚", text: "Family-recipe jollof rice & sides" },
                  { emoji: "📦", text: "Fresh pickup — 1499 Regal Row, Dallas" },
                ].map(({ emoji, text }) => (
                  <li key={text} className="flex items-center gap-3 text-sm text-stone-700">
                    <span className="w-8 h-8 rounded-full bg-brand-peach/30 flex items-center justify-center text-base shrink-0">
                      {emoji}
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
              <Link
                href={siteConfig.links.orderOnline}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-brand-brown text-white text-sm font-semibold hover:bg-brand-brown/90 transition-colors shadow-sm"
              >
                Order for Pickup →
              </Link>
            </div>
          </div>
        </Container>
      </section>


      {/* ─────────────────── 4. 5 SENSES SHOWCASE (Display Only) ─── */}
      <section className="py-16 sm:py-20 bg-[#FDFBF7]">
        <Container size="wide">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-brand-orange">
              Kitchen Showcase
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
              Featured Dishes & Specialties
            </h2>
            <p className="text-sm text-stone-500">
              Prepared with ingredients sourced directly from Nigeria — the richness and soul of home cooking.
            </p>
          </div>
          <FeaturedMealsSection />
        </Container>
      </section>


      {/* ──────────────────────────────── 5. ABOUT US ─── */}
      <section className="py-16 sm:py-20 bg-brand-brown text-white">
        <Container size="default">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-brand-peach/80">
              About Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-snug">
              A Bridge Back to Culture, Community &amp; Memory
            </h2>
            <p className="text-brand-peach/80 text-base sm:text-lg leading-relaxed">
              Our story began with a simple belief: food carries memory. For many in the diaspora,
              the taste of home is more than a craving — it is a connection to family, childhood,
              culture, and identity. We created Finesse Touch to be that bridge.
            </p>
            <p className="text-brand-peach/70 text-sm sm:text-base leading-relaxed">
              Every ingredient is carefully sourced from Nigeria, ensuring that each dish carries
              the authenticity, richness, and soul of home cooking. From the aroma of jollof
              simmering slowly to the comfort of a perfectly spiced pepper soup, our meals echo
              the flavours we grew up with — recipes inspired by our mothers, aunties, and grandmas.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href={siteConfig.links.catering}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-brand-orange text-white text-sm font-semibold hover:bg-brand-orange/90 transition-colors shadow-warm"
              >
                Inquire About Catering
              </Link>
              <Link
                href={siteConfig.links.contact}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-brand-peach/40 text-brand-peach text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </Container>
      </section>


      {/* ──────────────────────────── 6. CONTACT / LOCATION ─── */}
      <section className="py-16 sm:py-20 bg-white border-t border-stone-100">
        <Container size="default">
          <div className="text-center space-y-2 mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-brand-orange">
              Visit Our Kitchen
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
              Dallas Storefront Pickup
            </h2>
            <p className="text-sm text-stone-500 max-w-sm mx-auto">
              Place your order online and pick up fresh, hot Nigerian meals directly from our Dallas location.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
            {[
              {
                emoji: "📍",
                label: "Address",
                value: "1499 Regal Row suite #107\nDallas, TX 75247",
                href: siteConfig.mapUrl,
                isExternal: true,
              },
              {
                emoji: "📞",
                label: "Phone",
                value: siteConfig.phoneDisplay,
                sub: "Call for catering consultations",
                href: `tel:${siteConfig.phone}`,
                isExternal: false,
              },
              {
                emoji: "✉️",
                label: "Email",
                value: siteConfig.email,
                sub: "Direct catering inquiries",
                href: `mailto:${siteConfig.email}`,
                isExternal: false,
              },
            ].map(({ emoji, label, value, sub, href, isExternal }) => (
              <a
                key={label}
                href={href}
                {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group p-6 rounded-2xl border border-stone-100 bg-stone-50/60 text-center space-y-2 hover:border-brand-peach hover:shadow-sm transition-all"
              >
                <span className="text-3xl block">{emoji}</span>
                <h3 className="font-serif text-base font-bold text-stone-900">{label}</h3>
                <p className="text-sm text-stone-600 whitespace-pre-line leading-relaxed group-hover:text-brand-orange transition-colors">
                  {value}
                </p>
                {sub && <p className="text-[11px] text-stone-400">{sub}</p>}
              </a>
            ))}
          </div>
        </Container>
      </section>

    </main>
  );
}
