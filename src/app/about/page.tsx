import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "About Us | Finesse Touch Catering | Dallas, TX",
  description:
    "Learn about Finesse Touch Catering in Dallas, Texas. Dedicated to authentic Nigerian cuisine, warm cultural hospitality, and memorable dining experiences.",
};

export default function AboutPage() {
  return (
    <div className="py-8 sm:py-12">
      <Container size="wide">
        {/* Page Header */}
        <div className="max-w-3xl space-y-4 mb-12">
          <Badge variant="orange" size="sm">
            Our Story & Heritage
          </Badge>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-brown">
            Authentic Nigerian Cuisine & Hospitality in Dallas
          </h1>
          <p className="font-serif italic text-lg sm:text-xl text-brand-orange">
            &ldquo;{siteConfig.tagline}&rdquo;
          </p>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            Finesse Touch Catering was born out of a profound passion for authentic West African cooking, vibrant communal culture, and the sacred tradition of welcoming every guest as family.
          </p>
        </div>

        {/* Feature Split Layout */}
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

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              The Meaning of Gathering Around the Table
            </h2>
            <p className="text-base text-stone-600 leading-relaxed">
              In Nigerian heritage, mealtime is not a routine &mdash; it is an experience. It is the joyous rhythm of family reunions, celebrations of milestones, laughter shared over steaming bowls of soup, and the comforting satisfaction of authentic home-cooked flavors.
            </p>
            <p className="text-base text-stone-600 leading-relaxed">
              At Finesse Touch Catering, we bring those vivid cultural traditions to Dallas, Texas. Every batch of stew, seasoned protein, and specialty rice is cooked with attention to detail, using time-honored techniques passed down through generations.
            </p>
            <div className="pt-2 flex items-center gap-4">
              <Link href={siteConfig.links.orderOnline}>
                <Button variant="primary" size="md">
                  Order Food Online
                </Button>
              </Link>
              <Link href={siteConfig.links.catering}>
                <Button variant="outline" size="md">
                  Catering Inquiries
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="rounded-lg border border-border bg-surface p-8 sm:p-12 shadow-subtle my-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="peach" size="sm">
              Our Principles
            </Badge>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-2">
              What Defines Our Kitchen
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <span className="text-2xl" role="img" aria-label="Heart">❤️</span>
              <h3 className="font-serif text-lg font-bold text-stone-900">
                Warm Hospitality
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Hospitality is at the heart of Nigerian culture. We treat every customer with genuine warmth, care, and attentiveness.
              </p>
            </div>

            <div className="space-y-3">
              <span className="text-2xl" role="img" aria-label="Spice">🌶️</span>
              <h3 className="font-serif text-lg font-bold text-stone-900">
                Authentic Flavor
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                We never compromise on tradition. Our recipes feature authentic spices, slow marination, and time-tested cooking methods.
              </p>
            </div>

            <div className="space-y-3">
              <span className="text-2xl" role="img" aria-label="Plate">🍽️</span>
              <h3 className="font-serif text-lg font-bold text-stone-900">
                Generosity & Pride
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                From single pickup meals to wedding banquets, our portions are hearty, satisfying, and prepared with undeniable culinary pride.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="rounded-lg bg-surface-muted border border-border-subtle p-8 sm:p-10 text-center max-w-2xl mx-auto my-12 space-y-4">
          <h3 className="font-serif text-2xl font-bold text-brand-brown">
            Taste Home-Cooked Nigerian Tradition
          </h3>
          <p className="text-sm text-stone-600">
            Whether picking up dinner tonight or planning your next milestone gathering, we look forward to serving you.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href={siteConfig.links.orderOnline}>
              <Button variant="primary" size="md">
                Order Pickup Now
              </Button>
            </Link>
            <Link href={siteConfig.links.contact}>
              <Button variant="outline" size="md">
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
