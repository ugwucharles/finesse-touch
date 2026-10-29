import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28 bg-gradient-to-b from-surface via-bg to-surface-muted/40 border-b border-border-subtle">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2">
                <Badge variant="orange" size="md">
                  Dallas, Texas &bull; Authentic Nigerian
                </Badge>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-brown leading-[1.12]">
                Welcome Home. <br />
                <span className="text-brand-orange italic font-normal">We Saved You a Plate.</span>
              </h1>

              <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed">
                Step into the warmth of true Nigerian hospitality. At Finesse Touch Catering, every recipe is prepared with love, authentic spices, and the comfort of home-cooked tradition right here in Dallas.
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

              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-stone-500 border-t border-border-subtle">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-orange" />
                  <span>1499 Regal Row suite #107, Dallas</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-brown" />
                  <span>Custom Event Catering</span>
                </div>
              </div>
            </div>

            {/* Hero Right Media */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] sm:aspect-[1/1] w-full rounded-lg overflow-hidden border border-border shadow-warm-lg bg-surface-muted">
                <Image
                  src="/images/hero-jollof.jpg"
                  alt="Aesthetic West African culinary presentation representing authentic Nigerian dining"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs uppercase tracking-widest font-semibold text-brand-peach">
                    Culinary Heritage
                  </p>
                  <p className="font-serif text-lg font-bold">
                    Rich Flavors &bull; Savor Every Bite
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <Section spacing="md">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <Badge variant="peach" size="sm">
            Our Culinary Philosophy
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
            More Than Just Food &mdash; A Celebration of Culture
          </h2>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            In Nigerian culture, food is the center of celebration, family, and togetherness. Finesse Touch Catering was created to bring that authentic spirit to Dallas, Texas. Whether you are craving the comfort of classic native dishes or planning an elaborate celebration, our kitchen is dedicated to honoring tradition with quality ingredients and heartfelt hospitality.
          </p>
        </div>
      </Section>

      {/* 3. FOOD DISCOVERY SECTION */}
      <Section spacing="md" className="bg-surface border-y border-border-subtle">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-orange mb-2">
            The Kitchen Offering
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 mb-4">
            Authentic Flavors, Made Fresh for You
          </h2>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            From smoky party jollof and seasoned proteins to rich, hearty soups and traditional swallows, our kitchen serves genuine Nigerian cuisine. Our complete menu and real-time prices are managed directly through our integrated Square catalog.
          </p>
        </div>

        {/* Feature Cards Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Feature 1 */}
          <div className="rounded-md border border-border bg-bg p-6 flex flex-col justify-between hover:border-brand-peach hover:shadow-warm transition-all">
            <div className="space-y-3">
              <span className="text-2xl" role="img" aria-label="Rice">🍲</span>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Signature Rice Dishes
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Slow-simmered authentic party Jollof, savory fried rice, and native grain specialties infused with aromatic peppers and traditional seasonings.
              </p>
            </div>
            <div className="pt-6 border-t border-border-subtle mt-6 flex items-center justify-between text-xs text-stone-500">
              <span className="font-medium text-brand-orange">Prepared Fresh Daily</span>
              <span>Pickup in Dallas</span>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="rounded-md border border-border bg-bg p-6 flex flex-col justify-between hover:border-brand-peach hover:shadow-warm transition-all">
            <div className="space-y-3">
              <span className="text-2xl" role="img" aria-label="Meat and fish">🥩</span>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Savory Meats & Proteins
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Tender seasoned beef, spicy peppered meats, succulent goat, and fish seasoned with traditional West African spice rubs.
              </p>
            </div>
            <div className="pt-6 border-t border-border-subtle mt-6 flex items-center justify-between text-xs text-stone-500">
              <span className="font-medium text-brand-orange">Rich & Flavorful</span>
              <span>Pickup in Dallas</span>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="rounded-md border border-border bg-bg p-6 flex flex-col justify-between hover:border-brand-peach hover:shadow-warm transition-all">
            <div className="space-y-3">
              <span className="text-2xl" role="img" aria-label="Soups and traditional dishes">🥣</span>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Traditional Soups & Swallows
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Rich, slow-cooked Nigerian native soups prepared with authentic ingredients, paired seamlessly with your preferred traditional swallows.
              </p>
            </div>
            <div className="pt-6 border-t border-border-subtle mt-6 flex items-center justify-between text-xs text-stone-500">
              <span className="font-medium text-brand-orange">Authentic Recipes</span>
              <span>Pickup in Dallas</span>
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link href={siteConfig.links.orderOnline}>
            <Button size="md" variant="primary">
              Browse Menu & Order Pickup &rarr;
            </Button>
          </Link>
        </div>
      </Section>

      {/* 4. CATERING PROMOTION */}
      <Section spacing="md">
        <div className="rounded-lg border border-border bg-surface-muted p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <Badge variant="brown" size="sm">
                Event Catering Services
              </Badge>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
                Let Us Cater Your Next Unforgettable Gathering
              </h2>
              <p className="text-base text-stone-600 leading-relaxed max-w-xl">
                From intimate family celebrations and milestone birthdays to grand weddings and corporate banquets, we craft generous, flavorful Nigerian feasts tailored to your occasion.
              </p>
              <ul className="space-y-2.5 text-sm text-stone-700">
                <li className="flex items-center gap-2">
                  <span className="text-brand-orange font-bold">&#10003;</span>
                  <span>Customized menu selections tailored to your guests</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand-orange font-bold">&#10003;</span>
                  <span>Generous, authentic portions prepared with top-grade ingredients</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand-orange font-bold">&#10003;</span>
                  <span>Dedicated planning and bespoke quote consultation</span>
                </li>
              </ul>
              <div className="pt-3">
                <Link href={siteConfig.links.catering}>
                  <Button size="lg" variant="secondary">
                    Request a Catering Quote
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-[4/3] rounded-md overflow-hidden border border-border shadow-warm">
              <Image
                src="/images/catering-banquet.jpg"
                alt="Buffet presentation showcasing banquet and celebration dining"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* 5. HOSPITALITY / STORY SECTION */}
      <Section spacing="md" className="bg-surface border-t border-border-subtle">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative aspect-[4/3] rounded-md overflow-hidden border border-border shadow-warm">
            <Image
              src="/images/about-hospitality.jpg"
              alt="Warm gathering and dining hospitality atmosphere"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <Badge variant="orange" size="sm">
              Our Hospitality Heritage
            </Badge>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-stone-900">
              The True Meaning of Nigerian Hospitality
            </h2>
            <p className="text-base text-stone-600 leading-relaxed">
              When you walk into a Nigerian home, you are greeted with warmth, open arms, and a generous plate of food. At Finesse Touch Catering, that timeless tradition is the foundation of everything we do.
            </p>
            <p className="text-base text-stone-600 leading-relaxed">
              We take pride in cooking without shortcuts. Our peppers are freshly blended, our meats slow-marinated, and our recipes crafted to evoke nostalgic memories of home while offering a refined dining experience right here in Dallas.
            </p>
            <div className="pt-2">
              <Link href={siteConfig.links.about}>
                <Button variant="outline" size="md">
                  Read Our Full Story &rarr;
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* 6. CLOSING CALL TO ACTION */}
      <Section spacing="lg" className="text-center bg-surface-muted/60">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-brown">
            Ready to Taste the Difference?
          </h2>
          <p className="text-base text-stone-600 leading-relaxed">
            Order your favorite dishes online for convenient Dallas pickup, or get in touch with our team to arrange custom catering for your upcoming special event.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link href={siteConfig.links.orderOnline}>
              <Button size="lg" variant="primary" className="w-full sm:w-auto shadow-warm">
                Order Online Now
              </Button>
            </Link>
            <Link href={siteConfig.links.catering}>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Request Catering Consultation
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
