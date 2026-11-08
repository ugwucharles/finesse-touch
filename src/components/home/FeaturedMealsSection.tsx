import React from "react";
import Link from "next/link";
import { getSensesFeaturedMeals } from "@/services/sensesCatalog";
import { FeaturedMealCard } from "@/components/home/FeaturedMealCard";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { BowlIcon } from "@/components/ui/Icons";

/** Fetches up to 10 display-only meals from 5 Senses catalog. */
export async function FeaturedMealsSection() {
  const result = await getSensesFeaturedMeals(10);
  const items = result.items || [];

  if (result.status !== "ok" || items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-200 p-10 text-center max-w-xl mx-auto bg-stone-50/60 space-y-4">
        <div className="w-16 h-16 rounded-full bg-brand-peach/30 text-brand-orange mx-auto flex items-center justify-center">
          <BowlIcon className="w-8 h-8" />
        </div>
        <h3 className="font-serif text-xl font-bold text-stone-900">
          Authentic Seasonal Dishes
        </h3>
        <p className="text-sm text-stone-500 leading-relaxed">
          Our culinary showcase is updated directly from our Square kitchen catalog.
          Browse catering options or contact us to explore today&apos;s selections.
        </p>
        <div className="flex justify-center gap-3">
          <Link href={siteConfig.links.catering}>
            <Button size="sm" variant="primary">Explore Catering</Button>
          </Link>
          <Link href={siteConfig.links.contact}>
            <Button size="sm" variant="outline">Contact Us</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
      {items.map((meal) => (
        <FeaturedMealCard key={meal.id} item={meal} />
      ))}
    </div>
  );
}
