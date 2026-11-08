import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CateringInquiryForm } from "@/components/catering/CateringInquiryForm";

export const metadata: Metadata = {
  title: "Catering Services | Finesse Touch Catering | Dallas, TX",
  description:
    "Elevate your celebrations with premier Nigerian catering by Finesse Touch Catering in Dallas, Texas. Bespoke culinary packages for weddings, corporate events, and private gatherings.",
  alternates: {
    canonical: "/catering",
  },
  openGraph: {
    title: "Nigerian Catering Services in Dallas | Finesse Touch Catering",
    description:
      "Full service catering, party pans, and live chef stations for weddings, celebrations, and corporate galas across Dallas Fort Worth.",
    url: "/catering",
    type: "website",
    images: [
      {
        url: "/images/catering-banquet.jpg",
        width: 1200,
        height: 630,
        alt: "Celebration banquet presentation by Finesse Touch Catering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Event Catering Services | Finesse Touch Catering",
    description: "Premier Nigerian catering for weddings and events in Dallas Fort Worth.",
    images: ["/images/catering-banquet.jpg"],
  },
};

export default function CateringPage() {
  return (
    <div className="py-8 sm:py-12">
      <Container size="wide">
        {/* 1. CATERING HERO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="orange" size="sm">
              Event Catering &bull; Dallas-Fort Worth
            </Badge>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-brown">
              Authentic Nigerian Catering for Unforgettable Gatherings
            </h1>
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl">
              From intimate family feasts to grand wedding banquets and corporate galas, Finesse Touch Catering brings authentic Nigerian culinary excellence, generous hospitality, and memorable flavor to your special event in Dallas, Texas.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a href="#inquiry-form">
                <Button size="lg" variant="primary" fullWidth className="sm:w-auto shadow-warm">
                  Request a Catering Quote
                </Button>
              </a>
              <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>
                <Button size="lg" variant="outline" fullWidth className="sm:w-auto">
                  Call to Discuss: {siteConfig.phoneDisplay}
                </Button>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/3] rounded-lg overflow-hidden border border-border shadow-warm bg-surface-muted">
            <Image
              src="/images/catering-banquet.jpg"
              alt="Buffet banquet spread showcasing celebratory dining"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* 2. CATERING USE CASES */}
        <div className="my-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange mb-2">
              Tailored For Every Event
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
              Catering Services for Every Occasion
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mt-3">
              We customize every catering order to fit your unique guest count, dietary preferences, and event style.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Occasion 1 */}
            <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 space-y-4 shadow-subtle flex flex-col justify-between">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-full bg-brand-peach/30 text-brand-brown flex items-center justify-center font-bold text-lg">
                  💍
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Weddings & Engagements
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Celebrate love with an abundant spread of authentic Nigerian dishes. We ensure your wedding guests enjoy rich, traditional flavors with generous, elegant presentation.
                </p>
              </div>
              <div className="pt-4 border-t border-border-subtle text-xs text-stone-500">
                Custom menu planning &bull; Large guest capacity
              </div>
            </div>

            {/* Occasion 2 */}
            <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 space-y-4 shadow-subtle flex flex-col justify-between">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-full bg-brand-peach/30 text-brand-brown flex items-center justify-center font-bold text-lg">
                  🎉
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Private & Family Celebrations
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Birthdays, naming ceremonies, anniversaries, graduations, and holiday feasts. Let our kitchen handle the cooking so you can enjoy your guests.
                </p>
              </div>
              <div className="pt-4 border-t border-border-subtle text-xs text-stone-500">
                Family-style trays &bull; Party favorites
              </div>
            </div>

            {/* Occasion 3 */}
            <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 space-y-4 shadow-subtle flex flex-col justify-between">
              <div className="space-y-3">
                <div className="h-10 w-10 rounded-full bg-brand-peach/30 text-brand-brown flex items-center justify-center font-bold text-lg">
                  🏢
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Corporate & Organizational Galas
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Bring vibrant African culture and exquisite cuisine to corporate luncheons, cultural showcases, association banquets, and executive retreats.
                </p>
              </div>
              <div className="pt-4 border-t border-border-subtle text-xs text-stone-500">
                Professional coordination &bull; Prompt delivery/pickup
              </div>
            </div>
          </div>
        </div>

        {/* 3. HOW CATERING WORKS (CUSTOMIZED MODEL) */}
        <div className="rounded-2xl border border-border bg-surface-muted p-8 sm:p-12 my-16 shadow-subtle">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <Badge variant="brown" size="sm">
                What Happens Next
              </Badge>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
                Your Catering Journey
              </h2>
              <p className="text-base text-stone-600 leading-relaxed max-w-2xl mx-auto">
                Rather than forcing every event into rigid, one-size-fits-all packages, we build tailored quotes around your specific event requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
              <div className="bg-white rounded-xl border border-stone-200/80 p-5 space-y-2.5 shadow-xs">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-white font-bold text-xs">
                  01
                </span>
                <h3 className="font-semibold text-stone-900 text-sm">Submit Inquiry</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Fill out our inquiry form with your date, guest count, and favorite dishes.
                </p>
              </div>

              <div className="bg-white rounded-xl border border-stone-200/80 p-5 space-y-2.5 shadow-xs">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-white font-bold text-xs">
                  02
                </span>
                <h3 className="font-semibold text-stone-900 text-sm">We Review &amp; Consult</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Our catering director reviews your details within 24–48 hours to discuss specifics.
                </p>
              </div>

              <div className="bg-white rounded-xl border border-stone-200/80 p-5 space-y-2.5 shadow-xs">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-white font-bold text-xs">
                  03
                </span>
                <h3 className="font-semibold text-stone-900 text-sm">Tailored Proposal</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Receive a transparent, personalized menu and pricing breakdown tailored to your budget.
                </p>
              </div>

              <div className="bg-white rounded-xl border border-stone-200/80 p-5 space-y-2.5 shadow-xs">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-white font-bold text-xs">
                  04
                </span>
                <h3 className="font-semibold text-stone-900 text-sm">Flawless Feast</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Your food is prepared fresh on the event day for seamless pickup, delivery, or buffet setup.
                </p>
              </div>
            </div>

            <div className="text-center pt-2">
              <a href="#inquiry-form">
                <Button size="lg" variant="primary" className="shadow-warm">
                  Start Your Catering Inquiry &darr;
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* 4. DEDICATED CATERING INQUIRY FORM */}
        <div className="my-16">
          <CateringInquiryForm />
        </div>

        {/* 5. VISUAL SHOWCASE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-16">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-lg overflow-hidden border border-border shadow-warm">
            <Image
              src="/images/grilled-protein.jpg"
              alt="Grilled savory meat and protein representative of Nigerian culinary craftsmanship"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <Badge variant="peach" size="sm">
              Authentic Ingredients
            </Badge>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              Generous Portions, Uncompromising Quality
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              When hosting an event, food should never run low, and flavors should never be muted. Our kitchen handles catering with the same precision and pride as cooking for our own family.
            </p>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Complete the inquiry form above to discuss your vision, reserve available dates, and receive a customized quote.
            </p>
            <div className="pt-2">
              <a href="#inquiry-form">
                <Button variant="outline" size="md">
                  Request a Catering Quote &uarr;
                </Button>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
