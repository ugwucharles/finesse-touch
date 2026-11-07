"use client";

import React from "react";
import { Container } from "@/components/layout/Container";

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  text: string;
  stars: number;
  highlight?: string;
  date?: string;
  url?: string;
}

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=Finesse+Touch+African+Restaurant+Dallas+TX+reviews";

const GOOGLE_REVIEWS: TestimonialItem[] = [
  {
    id: "g-rev-1",
    name: "Oluwaseun A.",
    role: "Dallas, TX · Verified Google Review",
    highlight: "Tastes Amazing & Reminds Me of Africa",
    stars: 5,
    date: "Google Review",
    text: "The food here tastes amazing and truly reminds me of Africa! The Efo Riro is cooked to perfection with traditional locust beans, crayfish, and tender assorted meats. Easily the most authentic Nigerian kitchen in the Dallas area.",
  },
  {
    id: "g-rev-2",
    name: "Tosin B.",
    role: "DFW Metroplex · Verified Google Review",
    highlight: "Seafood Okra is a 10 Out of 10",
    stars: 5,
    date: "Google Review",
    text: "The Seafood Okra Soup is an absolute 10 out of 10! Loaded with fresh crabs, prawns, and rich traditional broth. You can tell they put genuine love and passion into every single container. We order regularly!",
  },
  {
    id: "g-rev-3",
    name: "Emmanuel O.",
    role: "Irving, TX · Verified Google Review",
    highlight: "Genuine Taste of Home in DFW",
    stars: 5,
    date: "Google Review",
    text: "Finally found authentic Nigerian cooking in Dallas that doesn't compromise on flavor or quality. The Egusi soup was rich, thick, and perfectly seasoned, and the swallow was hot and smooth. Pickup on Regal Row was quick and friendly.",
  },
  {
    id: "g-rev-4",
    name: "Blessing K.",
    role: "Arlington, TX · Verified Google Review",
    highlight: "Flawless Event Catering",
    stars: 5,
    date: "Google Review",
    text: "Finesse Touch catered our celebration and our guests couldn't stop raving about the food! The Smokey Party Jollof and Peppered Chicken were the stars of the evening. Hot, fresh, and beautifully packaged.",
  },
  {
    id: "g-rev-5",
    name: "Adeola M.",
    role: "Plano, TX · Verified Google Review",
    highlight: "White Rice & Ayamase Perfection",
    stars: 5,
    date: "Google Review",
    text: "The White Rice with Ayamase designer stew and fried sweet plantains was out of this world. Packed with bold bleached palm oil flavor and tender meats. Packaging is always clean, leak-proof, and professional.",
  },
  {
    id: "g-rev-6",
    name: "Chinedu E.",
    role: "Dallas, TX · Verified Google Review",
    highlight: "Banga Soup with Catfish & Fried Yam",
    stars: 5,
    date: "Google Review",
    text: "The Banga Soup with Catfish is hands down the best in North Texas. Rich, thick palm nut extract infused with aromatic delta spices and tender fish. The fried yam with mackerel sauce is unmatched.",
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 sm:py-24 bg-gradient-to-b from-[#FAF7F2] via-[#F6EFE5] to-[#F1E7D8] relative overflow-hidden border-t border-stone-200">
      <Container size="wide">
        {/* Section Header */}
        <div className="mb-14 text-center max-w-2xl mx-auto space-y-3">
          {/* Google Reviews Badge */}
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-stone-200 shadow-xs hover:border-amber-400 hover:shadow-sm transition-all mb-1 group"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span className="text-xs font-bold text-stone-800 tracking-wide uppercase">
              Google Customer Reviews
            </span>
            <span className="text-xs font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
              4.8 ★
            </span>
          </a>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900 leading-tight">
            What Our Guests Say
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Authentic Google reviews from dinner patrons, catering hosts, and families across the Dallas–Fort Worth metroplex.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {GOOGLE_REVIEWS.map((item) => (
            <a
              key={item.id}
              href={item.url || GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Read ${item.name}'s review on Google`}
              className="group bg-white rounded-3xl p-7 sm:p-8 border border-stone-200/80 shadow-xs hover:shadow-xl hover:border-brand-orange/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div className="space-y-4">
                {/* Header with Stars + Google Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500 text-sm">
                    {Array.from({ length: item.stars }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-stone-600 bg-stone-100 group-hover:bg-amber-50 group-hover:text-amber-800 group-hover:border-amber-200 border border-transparent px-2.5 py-0.5 rounded-full transition-colors">
                    <svg className="w-3 h-3" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    <span>Google</span>
                    <span className="text-[10px] text-stone-400 group-hover:text-brand-orange ml-0.5">&rarr;</span>
                  </span>
                </div>

                {item.highlight && (
                  <h3 className="font-serif font-bold text-base text-stone-900 group-hover:text-brand-orange transition-colors">
                    &ldquo;{item.highlight}&rdquo;
                  </h3>
                )}

                <p className="text-stone-600 text-sm leading-relaxed italic">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-stone-900 text-sm group-hover:text-brand-orange transition-colors">{item.name}</h4>
                  <p className="text-xs text-stone-500">{item.role}</p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <span>✓</span>
                  <span>Verified</span>
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* View More Reviews on Google Link */}
        <div className="mt-12 sm:mt-14 text-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 text-stone-800 hover:text-brand-orange font-semibold text-sm sm:text-base transition-colors group py-2 px-4 rounded-full hover:bg-white/60"
          >
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span className="underline underline-offset-4 decoration-stone-300 group-hover:decoration-brand-orange">
              View more reviews on Google
            </span>
            <span className="text-stone-400 group-hover:text-brand-orange group-hover:translate-x-1 transition-all">
              &rarr;
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
