import React from "react";
import Link from "next/link";
import { getSensesFeaturedMeals } from "@/services/sensesCatalog";
import { FeaturedMealCard } from "@/components/home/FeaturedMealCard";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

export async function FeaturedMealsSection() {
  const result = await getSensesFeaturedMeals(10);
  const items = result.items || [];

  return (
    <section className="py-12 sm:py-16 bg-surface border-y border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange mb-2">
            The Kitchen Showcase
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 mb-3">
            Featured Dishes &amp; Specialties
          </h2>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            Prepared with ingredients sourced directly from Nigeria, each dish carries the authenticity, richness, and soul of home cooking.
          </p>
        </div>

        {/* 10 Meals Grid */}
        {result.status === "ok" && items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {items.map((meal) => (
              <FeaturedMealCard key={meal.id} item={meal} />
            ))}
          </div>
        ) : (
          /* Graceful State when live credentials are not yet set */
          <div className="rounded-xl border border-dashed border-border p-10 text-center max-w-xl mx-auto bg-bg space-y-4">
            <span className="text-3xl">🍲</span>
            <h3 className="font-serif text-xl font-bold text-stone-900">
              Authentic Seasonal Dishes
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Our culinary showcase is updated directly from our Square kitchen catalog. In the meantime, browse our catering options or contact us directly to explore today&apos;s fresh selections.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <Link href={siteConfig.links.catering}>
                <Button size="sm" variant="primary">
                  Explore Catering
                </Button>
              </Link>
              <Link href={siteConfig.links.contact}>
                <Button size="sm" variant="outline">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Bottom CTA to Order Online or Inquire */}
        <div className="mt-10 sm:mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href={siteConfig.links.orderOnline}>
            <Button size="md" variant="primary" className="shadow-warm">
              Order Online for Pickup &rarr;
            </Button>
          </Link>
          <Link href={siteConfig.links.catering}>
            <Button size="md" variant="outline">
              Inquire About Event Catering
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
