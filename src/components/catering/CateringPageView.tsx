"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { WeddingRingsIcon, PartyIcon, BuildingIcon } from "@/components/ui/Icons";
import { CateringInquiryModal } from "./CateringInquiryModal";
import { CateringMenuSpread } from "./CateringMenuSpread";

export function CateringPageView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDishForInquiry, setSelectedDishForInquiry] = useState<string | undefined>(undefined);

  const handleInquireDish = (dishName: string) => {
    setSelectedDishForInquiry(dishName);
    setIsModalOpen(true);
  };

  // Auto-open modal if URL points to inquiry (e.g. /catering#inquiry or /catering?inquiry=true)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      const search = window.location.search;
      if (hash.includes("inquiry") || search.includes("inquiry")) {
        setIsModalOpen(true);
      }
    }
  }, []);

  return (
    <div className="py-8 sm:py-12">
      <Container size="wide">
        {/* 1. CATERING HERO */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center mb-12 sm:mb-16 lg:mb-20">
          <div className="md:col-span-7 space-y-4 sm:space-y-6">
            <Badge variant="orange" size="sm">
              The Catering Experience &bull; Dallas-Fort Worth
            </Badge>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-3xl lg:text-5xl font-bold tracking-tight text-brand-brown leading-tight">
              Authentic Nigerian Catering for Unforgettable Gatherings
            </h1>
            <p className="text-base lg:text-lg text-stone-600 leading-relaxed max-w-xl">
              From intimate family feasts to grand wedding banquets and corporate galas, Finesse Touch Catering brings authentic Nigerian culinary excellence, generous hospitality, and memorable flavor to your special event in Dallas, Texas.
            </p>
            <div className="flex flex-col sm:flex-col lg:flex-row items-stretch lg:items-center gap-3.5 pt-2">
              <Button
                size="lg"
                variant="primary"
                fullWidth
                className="lg:w-auto shadow-warm cursor-pointer"
                onClick={() => setIsModalOpen(true)}
              >
                Inquire About Our Catering Service
              </Button>
              <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="w-full lg:w-auto">
                <Button size="lg" variant="outline" fullWidth className="lg:w-auto">
                  Call to Discuss: {siteConfig.phoneDisplay}
                </Button>
              </a>
            </div>
          </div>

          <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-border shadow-warm bg-surface-muted">
            <Image
              src="/images/catering-banquet.jpg"
              alt="Buffet banquet spread showcasing celebratory dining"
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 45vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* 2. CATERING USE CASES */}
        <div className="my-12 sm:my-16 lg:my-20">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8">
            {/* Occasion 1 */}
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:p-8 space-y-4 shadow-subtle flex flex-col justify-between hover:border-brand-orange/40 hover:shadow-md transition-all duration-300">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-brand-peach/30 text-brand-orange flex items-center justify-center">
                  <WeddingRingsIcon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Weddings &amp; Engagements
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Celebrate love with an abundant spread of authentic Nigerian dishes. We ensure your wedding guests enjoy rich, traditional flavors with generous, elegant presentation.
                </p>
              </div>
              <div className="pt-4 border-t border-border-subtle text-xs text-stone-500 font-medium">
                Custom menu planning &bull; Large guest capacity
              </div>
            </div>

            {/* Occasion 2 */}
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:p-8 space-y-4 shadow-subtle flex flex-col justify-between hover:border-brand-orange/40 hover:shadow-md transition-all duration-300">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-brand-peach/30 text-brand-orange flex items-center justify-center">
                  <PartyIcon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Private &amp; Family Celebrations
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Birthdays, naming ceremonies, anniversaries, graduations, and holiday feasts. Let our kitchen handle the cooking so you can enjoy your guests.
                </p>
              </div>
              <div className="pt-4 border-t border-border-subtle text-xs text-stone-500 font-medium">
                Family-style trays &bull; Party favorites
              </div>
            </div>

            {/* Occasion 3 */}
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 lg:p-8 space-y-4 shadow-subtle flex flex-col justify-between hover:border-brand-orange/40 hover:shadow-md transition-all duration-300">
              <div className="space-y-3">
                <div className="h-12 w-12 rounded-full bg-brand-peach/30 text-brand-orange flex items-center justify-center">
                  <BuildingIcon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Corporate &amp; Organizational Galas
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Bring vibrant African culture and exquisite cuisine to corporate luncheons, cultural showcases, association banquets, and executive retreats.
                </p>
              </div>
              <div className="pt-4 border-t border-border-subtle text-xs text-stone-500 font-medium">
                Professional coordination &bull; Prompt delivery/pickup
              </div>
            </div>
          </div>
        </div>

        {/* 3. CATERING MENU & TRAYS SPREAD */}
        <CateringMenuSpread onSelectInquiryDish={handleInquireDish} />

        {/* 4. HOW CATERING WORKS (CUSTOMIZED JOURNEY) */}
        <div className="rounded-2xl border border-border bg-surface-muted p-6 sm:p-8 md:p-10 lg:p-12 my-12 sm:my-16 lg:my-20 shadow-subtle">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-4">
              <div className="bg-white rounded-xl border border-stone-200/80 p-5 md:p-6 space-y-2.5 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-white font-bold text-xs mb-3">
                    01
                  </span>
                  <h3 className="font-semibold text-stone-900 text-sm">Submit Inquiry</h3>
                  <p className="text-xs text-stone-600 leading-relaxed mt-1">
                    Click the button below to provide your event date, estimated guests, and dish preferences.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-stone-200/80 p-5 md:p-6 space-y-2.5 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-white font-bold text-xs mb-3">
                    02
                  </span>
                  <h3 className="font-semibold text-stone-900 text-sm">We Review &amp; Consult</h3>
                  <p className="text-xs text-stone-600 leading-relaxed mt-1">
                    Our catering director reviews your details within 24–48 hours to discuss specifics.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-stone-200/80 p-5 md:p-6 space-y-2.5 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-white font-bold text-xs mb-3">
                    03
                  </span>
                  <h3 className="font-semibold text-stone-900 text-sm">Tailored Proposal</h3>
                  <p className="text-xs text-stone-600 leading-relaxed mt-1">
                    Receive a transparent, personalized menu and pricing breakdown tailored to your budget.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-stone-200/80 p-5 md:p-6 space-y-2.5 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-orange text-white font-bold text-xs mb-3">
                    04
                  </span>
                  <h3 className="font-semibold text-stone-900 text-sm">Flawless Feast</h3>
                  <p className="text-xs text-stone-600 leading-relaxed mt-1">
                    Your food is prepared fresh on the event day for seamless pickup, delivery, or buffet setup.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center pt-2">
              <Button
                size="lg"
                variant="primary"
                className="shadow-warm cursor-pointer"
                onClick={() => setIsModalOpen(true)}
              >
                Inquire About Our Catering Service &rarr;
              </Button>
            </div>
          </div>
        </div>

        {/* 4. VISUAL SHOWCASE */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center my-12 sm:my-16 lg:my-20">
          <div className="md:col-span-6 relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[340px] lg:min-h-[400px] rounded-2xl overflow-hidden border border-border shadow-warm">
            <Image
              src="/images/grilled-protein.jpg"
              alt="Grilled savory meat and protein representative of Nigerian culinary craftsmanship"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-6 space-y-4 md:space-y-5 lg:space-y-6">
            <Badge variant="peach" size="sm">
              The Catering Experience
            </Badge>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-stone-900 leading-tight">
              Generous Portions, Uncompromising Quality
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              When hosting an event, food should never run low, and flavors should never be muted. Our kitchen handles catering with the same precision and pride as cooking for our own family.
            </p>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Get in touch with us today to discuss your vision, reserve available dates, and receive a customized quote.
            </p>
            <div className="pt-2">
              <Button
                variant="outline"
                size="md"
                className="w-full sm:w-auto cursor-pointer"
                onClick={() => setIsModalOpen(true)}
              >
                Inquire About Our Catering Service &rarr;
              </Button>
            </div>
          </div>
        </div>
      </Container>

      {/* 5. POPUP MODAL FOR CATERING INQUIRY */}
      <CateringInquiryModal
        isOpen={isModalOpen}
        initialDish={selectedDishForInquiry}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedDishForInquiry(undefined);
        }}
      />
    </div>
  );
}
