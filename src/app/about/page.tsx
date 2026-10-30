import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: `About Us & Our Story | ${siteConfig.name} | Dallas, TX`,
  description:
    "Discover the story behind Finesse Touch Catering in Dallas, Texas. Dedicated to bridging the diaspora with authentically sourced Nigerian cuisine, cherished family recipes, and the comfort of home.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Our Story & Mission | Finesse Touch Catering",
    description:
      "Bridging the diaspora with authentically sourced Nigerian cuisine and cherished family recipes in Dallas, Texas.",
    url: "/about",
    type: "website",
    images: [
      {
        url: "/images/about-hospitality.jpg",
        width: 1200,
        height: 630,
        alt: "Nigerian culinary hospitality at Finesse Touch Catering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Finesse Touch Catering",
    description: "Authentic Nigerian dining and culinary heritage in Dallas, TX.",
    images: ["/images/about-hospitality.jpg"],
  },
};

export default function AboutPage() {
  return (
    <div className="py-8 sm:py-14">
      <Container size="wide">
        {/* Page Header */}
        <div className="max-w-3xl space-y-4 mb-12">
          <Badge variant="orange" size="sm">
            Our Story & Heritage
          </Badge>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-brown">
            Food Carries Memory. We Built the Bridge.
          </h1>
          <p className="font-serif italic text-lg sm:text-xl text-brand-orange">
            &ldquo;{siteConfig.tagline}&rdquo; &mdash; <span className="font-sans font-medium text-xs uppercase tracking-wider">{siteConfig.brandSubtagline}</span>
          </p>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            For many in the diaspora, the taste of home is more than a craving &mdash; it is a vital connection to family, childhood, culture, and identity. We created Finesse Touch Catering to be that bridge in Dallas, Texas.
          </p>
        </div>

        {/* Narrative Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-lg overflow-hidden border border-border shadow-warm bg-surface-muted">
            <Image
              src="/images/about-hospitality.jpg"
              alt="Dining atmosphere reflecting Nigerian hospitality and culinary tradition"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <Badge variant="peach" size="sm">
              Authentic Ingredients
            </Badge>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              Carefully Sourced from Nigeria
            </h2>
            <p className="text-base text-stone-600 leading-relaxed">
              Every key ingredient we use is carefully sourced from Nigeria, ensuring that each dish carries the authenticity, richness, and soul of home cooking. From the aroma of jollof simmering slowly to the comfort of a perfectly spiced pepper soup, our meals echo the flavors we grew up with &mdash; recipes inspired by our mothers, aunties, and grandmas.
            </p>
            <p className="text-base text-stone-600 leading-relaxed">
              For everyone who misses home, for those who long for familiar flavors, or simply want to share a piece of Nigerian culture with others, our restaurant is your home away from home. Here, we don&apos;t just serve food &mdash; we serve memories, comfort, heritage, and warmth. One plate at a time.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link href={siteConfig.links.orderOnline}>
                <Button variant="primary" size="md">
                  Order Food Online
                </Button>
              </Link>
              <Link href={siteConfig.links.catering}>
                <Button variant="outline" size="md">
                  Explore Catering
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Brand Pillars: Vision, Mission & Target */}
        <div className="rounded-lg border border-border bg-surface p-8 sm:p-12 shadow-subtle my-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="brown" size="sm">
              Brand Identity
            </Badge>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-2">
              Driven by Creativity, Flavor & Experience
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              We do more than feed &mdash; we design meals and moments that wake up your nostalgic palate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vision */}
            <div className="p-6 rounded-md bg-bg border border-border-subtle space-y-3">
              <div className="h-10 w-10 rounded-full bg-brand-orange/15 text-brand-orange flex items-center justify-center font-bold text-lg">
                📐
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Our Vision
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                To be the heart of Nigerian homecoming in the diaspora, where every meal is a bridge back to culture, community, and memory.
              </p>
            </div>

            {/* Mission */}
            <div className="p-6 rounded-md bg-bg border border-border-subtle space-y-3">
              <div className="h-10 w-10 rounded-full bg-brand-peach/30 text-brand-brown flex items-center justify-center font-bold text-lg">
                🚀
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Our Mission
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                To nourish connection by serving authentically sourced Nigerian cuisine, preserving cherished family recipes, and creating a welcoming space where food is the language of heritage, comfort, and belonging.
              </p>
            </div>

            {/* Target Audience / Community */}
            <div className="p-6 rounded-md bg-bg border border-border-subtle space-y-3">
              <div className="h-10 w-10 rounded-full bg-brand-brown/15 text-brand-brown flex items-center justify-center font-bold text-lg">
                🎯
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Our Community
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                First generation Nigerians in the diaspora craving an authentic, nostalgic taste of home, alongside food lovers throughout Dallas who appreciate bold culinary adventure.
              </p>
            </div>
          </div>
        </div>

        {/* Storefront Location Banner */}
        <div className="rounded-lg bg-surface-muted border border-border-subtle p-8 sm:p-10 text-center max-w-2xl mx-auto my-12 space-y-4">
          <h3 className="font-serif text-2xl font-bold text-brand-brown">
            Visit Our Dallas Kitchen
          </h3>
          <p className="text-sm font-medium text-stone-800">
            {siteConfig.location}
          </p>
          <p className="text-xs text-stone-600">
            Pickup orders and catering consultations available daily. Call us at{" "}
            <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="text-brand-orange font-semibold hover:underline">
              {siteConfig.phoneDisplay}
            </a>.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href={siteConfig.links.orderOnline}>
              <Button variant="primary" size="md">
                Order Pickup Now
              </Button>
            </Link>
            <a
              href={siteConfig.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="md">
                Get Directions &rarr;
              </Button>
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
}
