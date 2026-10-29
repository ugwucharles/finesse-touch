import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FeaturedMealsSection } from "@/components/home/FeaturedMealsSection";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24 bg-gradient-to-b from-surface via-bg to-surface-muted/30 border-b border-border-subtle">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="inline-flex items-center gap-2">
                <Badge variant="orange" size="md">
                  Dallas, Texas &bull; Authentic Nigerian
                </Badge>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-brown leading-[1.12]">
                Welcome Home. <br />
                <span className="text-brand-orange italic font-normal">
                  We Saved You a Plate.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed">
                Food carries memory. For Nigerians in the diaspora, authentic food connects us to family, childhood, culture, and identity. From our slow-simmered jollof to our comforting pepper soup, our meals echo the cherished recipes of our mothers and grandmas &mdash; bringing you the warmth and richness of home cooking right here in Dallas.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link href={siteConfig.links.orderOnline}>
                  <Button size="lg" variant="primary" fullWidth className="sm:w-auto shadow-warm">
                    Order Online (Pickup)
                  </Button>
                </Link>
                <Link href={siteConfig.links.catering}>
                  <Button size="lg" variant="outline" fullWidth className="sm:w-auto">
                    Explore Catering
                  </Button>
                </Link>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-6 text-xs text-stone-500 border-t border-border-subtle">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-orange" />
                  <span>1499 Regal Row suite #107, Dallas</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-brown" />
                  <span>Family Recipes &bull; Nigerian Ingredients</span>
                </div>
              </div>
            </div>

            {/* Right Media */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] sm:aspect-[1/1] w-full rounded-xl overflow-hidden border border-border shadow-warm-lg bg-surface-muted">
                <Image
                  src="/images/hero-jollof.jpg"
                  alt="Authentic Nigerian food representing the culinary heritage of Finesse Touch Catering"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs uppercase tracking-widest font-semibold text-brand-peach">
                    Authentic Heritage
                  </p>
                  <p className="font-serif text-base sm:text-lg font-bold">
                    Recipes Inspired by Home
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. SHORT BRAND INTRODUCTION */}
      <Section spacing="md">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <Badge variant="peach" size="sm">
            Our Story &amp; Purpose
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
            A Bridge Back to Culture, Community &amp; Memory
          </h2>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            At Finesse Touch Catering, we believe food is the purest language of heritage, comfort, and belonging. We carefully source our ingredients to preserve the authentic richness and soul of Nigerian home cooking. Whether you long for familiar flavors from home or wish to share Nigerian culinary traditions with loved ones, our kitchen is your home away from home.
          </p>
        </div>
      </Section>

      {/* 3. FEATURED MEALS (10 Meals from 5 Senses Square Catalog — Display Only) */}
      <FeaturedMealsSection />

      {/* 4. CATERING INTRODUCTION */}
      <Section spacing="md">
        <div className="rounded-xl border border-border bg-surface-muted p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-subtle">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="brown" size="sm">
                Event Catering
              </Badge>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
                Let Us Cater Your Special Gathering
              </h2>
              <p className="text-base text-stone-600 leading-relaxed max-w-xl">
                From family reunions and birthday celebrations to weddings and corporate events, we bring the warmth and generosity of Nigerian hospitality to your table. Every catering order is freshly prepared with genuine ingredients and heartfelt care.
              </p>
              <div className="pt-2">
                <Link href={siteConfig.links.catering}>
                  <Button size="lg" variant="primary" className="shadow-warm">
                    Inquire About Catering &rarr;
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden border border-border shadow-warm">
              <Image
                src="/images/catering-banquet.jpg"
                alt="Celebration banquet catering presentation"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* 5. CONTACT & STOREFRONT LOCATION */}
      <Section spacing="md" className="bg-surface border-t border-border-subtle">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-3 mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange">
              Visit Our Kitchen
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
              Convenient Dallas Storefront Pickup
            </h2>
            <p className="text-sm sm:text-base text-stone-600 max-w-xl mx-auto leading-relaxed">
              Place your order online and pick up fresh, hot Nigerian meals directly from our Dallas storefront location.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
            <div className="p-6 rounded-xl border border-border bg-bg space-y-2">
              <span className="text-2xl">📍</span>
              <h3 className="font-serif text-base font-bold text-stone-900">Address</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                1499 Regal Row suite #107<br />Dallas, TX 75247
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-bg space-y-2">
              <span className="text-2xl">📞</span>
              <h3 className="font-serif text-base font-bold text-stone-900">Phone</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                <a href="tel:+14697337701" className="hover:text-brand-orange transition-colors">
                  (469) 733-7701
                </a>
              </p>
              <p className="text-[11px] text-stone-400">Call for catering consultations</p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-bg space-y-2">
              <span className="text-2xl">✉️</span>
              <h3 className="font-serif text-base font-bold text-stone-900">Email</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                <a href="mailto:info@finessetouchcatering.com" className="hover:text-brand-orange transition-colors">
                  info@finessetouchcatering.com
                </a>
              </p>
              <p className="text-[11px] text-stone-400">Direct catering inquiries</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}