"use client";

import React, { useState } from "react";
import { Container } from "@/components/layout/Container";

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  text: string;
  stars: number;
  highlight?: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    name: "Dr. Chioma A.",
    role: "Dallas, TX · Catering Host",
    highlight: "Authentic Homeland Flavor",
    stars: 5,
    text: "The Jollof rice pan and pepper soup were the absolute highlight of our 50th birthday celebration! Every single guest asked who catered the food. The spices taste like they were brought straight from Lagos yesterday. 10/10 recommendation!",
  },
  {
    id: "rev-2",
    name: "Emeka O.",
    role: "Plano, TX · Regular Pickup Patron",
    highlight: "Tastes Just Like Home",
    stars: 5,
    text: "Finally, genuine Nigerian home cooking in the DFW metroplex that doesn't cut corners. The Egusi soup is packed with flavor, the goat meat is incredibly tender, and the pickup process on Regal Row was seamless and fast.",
  },
  {
    id: "rev-3",
    name: "Sarah & David M.",
    role: "Fort Worth, TX · Wedding Reception",
    highlight: "Outstanding Hospitality & Presentation",
    stars: 5,
    text: "Finesse Touch catered our wedding reception and completely exceeded our expectations. The presentation was gorgeous, the food arrived hot and fresh, and their team was so warm and professional. Everyone went back for seconds!",
  },
  {
    id: "rev-4",
    name: "Bolanle K.",
    role: "Irving, TX · Corporate Lunch",
    highlight: "Flawless Office Catering",
    stars: 5,
    text: "Ordered a combination of Party Jollof, fried plantains, and grilled suya chicken for our company multicultural lunch. Our colleagues are still raving about the flavors. The packaging and temperature were top-tier.",
  },
  {
    id: "rev-5",
    name: "Tunde W.",
    role: "Dallas, TX · Weekly Dinner Patron",
    highlight: "True Nostalgia in Every Bite",
    stars: 5,
    text: "Their tagline says 'We Saved You a Plate' and it truly feels that way. The warmth in the cooking reminds me of Sunday family dinners with my mother. You can taste the love and craftsmanship in every dish.",
  },
  {
    id: "rev-6",
    name: "Ngozi E.",
    role: "Arlington, TX · Anniversary Celebration",
    highlight: "Generous Portions & Pure Quality",
    stars: 5,
    text: "The flavors are rich, savory, and perfectly balanced. The portion sizes are generous and authentic. Finesse Touch is now our official family caterer for all upcoming celebrations!",
  },
];

export function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);

  const displayedTestimonials = showAll ? TESTIMONIALS : TESTIMONIALS.slice(0, 3);

  return (
    <section id="reviews" className="py-20 sm:py-24 bg-gradient-to-b from-[#FAF7F2] via-[#F6EFE5] to-[#F1E7D8] relative overflow-hidden border-t border-stone-200">
      <Container size="wide">
        {/* Section Header */}
        <div className="mb-14 text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange">
            Guest Love &amp; Testimonials
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900 leading-tight">
            What Our Guests Say
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Real stories from our dinner patrons, catering hosts, and families across Dallas Fort Worth.
          </p>
          <div className="flex items-center justify-center gap-1.5 pt-1 text-brand-orange text-lg">
            <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            <span className="text-xs font-bold text-stone-700 ml-2">5.0 Star Rated Catering &amp; Kitchen</span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {displayedTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-7 sm:p-8 border border-stone-200/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-500 text-sm">
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>

                {item.highlight && (
                  <h3 className="font-serif font-bold text-base text-stone-900">
                    &ldquo;{item.highlight}&rdquo;
                  </h3>
                )}

                <p className="text-stone-600 text-sm leading-relaxed italic">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-stone-900 text-sm">{item.name}</h4>
                  <p className="text-xs text-stone-500">{item.role}</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-peach/30 text-brand-brown">
                  Verified Guest
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View All / Less Button */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-stone-900 text-white text-xs font-bold uppercase tracking-[0.18em] shadow-md hover:bg-brand-orange hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            {showAll ? "Show Fewer Reviews" : "View All Guest Reviews (6)"}
          </button>
        </div>
      </Container>
    </section>
  );
}
