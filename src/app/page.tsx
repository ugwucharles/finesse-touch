import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Divider } from "@/components/ui/Divider";
import { PriceLabel } from "@/components/commerce/PriceLabel";
import { ProductCardFrame } from "@/components/commerce/ProductCardFrame";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-bg text-stone-900">
      {/* Structural Foundation Header */}
      <Header />

      <main className="flex-1">
        {/* Phase Status Banner */}
        <Section spacing="sm">
          <div className="max-w-3xl mx-auto">
            <Alert
              variant="info"
              title="Phase 2: Design System & Visual Foundation Established"
            >
              This is a development preview of the design tokens, typography, layout containers, and reusable UI components. Complete website pages (Home, Menu, Catering, About, Contact) and Square integration will be built in subsequent phases.
            </Alert>
          </div>
        </Section>

        {/* Brand & Typography Overview */}
        <Section spacing="sm" centered>
          <Badge variant="orange" size="md">
            Visual Foundation
          </Badge>
          <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-brown">
            {siteConfig.name}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-stone-600 max-w-xl mx-auto leading-relaxed">
            Premium Nigerian restaurant and catering design system inspired by refined hospitality, warmth, and culinary tradition.
          </p>

          <Divider label="Color Palette & Tokens" className="my-8" />

          {/* Color Tokens Display */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left max-w-2xl mx-auto">
            <div className="p-4 rounded-md border border-border bg-surface shadow-subtle">
              <div className="h-10 w-full rounded bg-brand-orange mb-2" />
              <p className="text-xs font-semibold text-stone-900">Burnt Orange</p>
              <p className="text-[11px] font-mono text-stone-500">#CC4E00</p>
            </div>
            <div className="p-4 rounded-md border border-border bg-surface shadow-subtle">
              <div className="h-10 w-full rounded bg-brand-peach mb-2" />
              <p className="text-xs font-semibold text-stone-900">Soft Peach</p>
              <p className="text-[11px] font-mono text-stone-500">#F9C7B0</p>
            </div>
            <div className="p-4 rounded-md border border-border bg-surface shadow-subtle">
              <div className="h-10 w-full rounded bg-brand-brown mb-2" />
              <p className="text-xs font-semibold text-stone-900">Deep Brown</p>
              <p className="text-[11px] font-mono text-stone-500">#75371F</p>
            </div>
            <div className="p-4 rounded-md border border-border bg-surface shadow-subtle">
              <div className="h-10 w-full rounded bg-brand-black mb-2" />
              <p className="text-xs font-semibold text-stone-900">Black</p>
              <p className="text-[11px] font-mono text-stone-500">#000000</p>
            </div>
          </div>
        </Section>

        {/* Component Samples */}
        <Section spacing="sm">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="p-6 rounded-lg border border-border bg-surface shadow-subtle space-y-6">
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Component Foundations
              </h3>

              {/* Button Variants */}
              <div className="space-y-2">
                <p className="text-xs uppercase font-semibold tracking-wider text-stone-500">
                  Button Variants
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary">Primary Action</Button>
                  <Button variant="secondary">Secondary Action</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost Link</Button>
                  <Button variant="primary" isLoading>Loading</Button>
                  <Button variant="primary" disabled>Disabled</Button>
                </div>
              </div>

              {/* Badges */}
              <div className="space-y-2">
                <p className="text-xs uppercase font-semibold tracking-wider text-stone-500">
                  Badge Variants
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="orange">Burnt Orange</Badge>
                  <Badge variant="peach">Soft Peach</Badge>
                  <Badge variant="brown">Deep Brown</Badge>
                  <Badge variant="success">Available</Badge>
                  <Badge variant="warning">Limited</Badge>
                  <Badge variant="error">Sold Out</Badge>
                  <Badge variant="outline">Pickup</Badge>
                </div>
              </div>

              {/* Commerce Framing Convention */}
              <div className="space-y-2">
                <p className="text-xs uppercase font-semibold tracking-wider text-stone-500">
                  Product Card Framing Prototype
                </p>
                <div className="max-w-sm">
                  <ProductCardFrame
                    title="Design System Card Structure"
                    description="Standardized presentation frame for future menu items pulled dynamically from Square Catalog."
                    badgeSlot={<Badge variant="orange" size="sm">Signature</Badge>}
                    priceSlot={<PriceLabel amountInCents={1850} size="md" />}
                    actionSlot={<Button size="sm">Select</Button>}
                  />
                </div>
              </div>
            </div>
          </div>
        </Section>
      </main>

      {/* Structural Foundation Footer */}
      <Footer />
    </div>
  );
}
