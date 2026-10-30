import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { FormField } from "@/components/ui/FormField";

export const metadata: Metadata = {
  title: `Contact Us & Location | ${siteConfig.name} | Dallas, TX`,
  description: `Visit Finesse Touch Catering at ${siteConfig.location}. Call ${siteConfig.phoneDisplay} or email ${siteConfig.email} for food orders, catering consultations, and inquiries.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Store Location | Finesse Touch Catering",
    description: `Storefront pickup & catering consultations at ${siteConfig.location}. Phone: ${siteConfig.phoneDisplay}.`,
    url: "/contact",
    type: "website",
    images: ["/images/catering-banquet.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Finesse Touch Catering",
    description: `Call ${siteConfig.phoneDisplay} or visit us in Dallas, TX.`,
    images: ["/images/catering-banquet.jpg"],
  },
};

export default function ContactPage() {
  return (
    <div className="py-8 sm:py-12">
      <Container size="wide">
        {/* Page Header */}
        <div className="max-w-3xl space-y-4 mb-12">
          <Badge variant="orange" size="sm">
            Dallas, Texas &bull; Direct Contact & Pickup
          </Badge>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-brown">
            Contact & Store Location
          </h1>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            We are always happy to hear from you. Visit our store location on Regal Row for pickup orders, or reach out directly to plan catering for your upcoming special occasion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16">
          {/* Contact Details & Location Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 shadow-subtle space-y-6">
              <h2 className="font-serif text-2xl font-bold text-stone-900">
                Storefront Information
              </h2>

              <div className="space-y-5 text-sm">
                {/* Store Address */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-brand-brown/15 text-brand-brown flex items-center justify-center font-bold text-base shrink-0">
                    📍
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900">Store Address</p>
                    <p className="text-stone-800 font-medium text-base mt-0.5">
                      {siteConfig.location}
                    </p>
                    <a
                      href={siteConfig.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs font-semibold text-brand-orange hover:underline mt-1"
                    >
                      Open in Google Maps &rarr;
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-brand-orange/15 text-brand-orange flex items-center justify-center font-bold text-base shrink-0">
                    📞
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900">Phone & Orders</p>
                    <a
                      href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                      className="text-brand-orange font-medium hover:underline text-base"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Call for instant questions or pickup orders.
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-brand-peach/30 text-brand-brown flex items-center justify-center font-bold text-base shrink-0">
                    ✉️
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900">Email Inquiries</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-brand-orange font-medium hover:underline break-all"
                    >
                      {siteConfig.email}
                    </a>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Send catering details, RFQs, or general notes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex flex-col gap-3">
                <a
                  href={siteConfig.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="secondary" fullWidth size="md">
                    📍 Get Driving Directions
                  </Button>
                </a>
                <Link href={siteConfig.links.orderOnline}>
                  <Button variant="primary" fullWidth size="md">
                    Order Food for Pickup
                  </Button>
                </Link>
                <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>
                  <Button variant="outline" fullWidth size="md">
                    Call: {siteConfig.phoneDisplay}
                  </Button>
                </a>
              </div>
            </div>

            {/* Dallas Regional Map Guidance Card */}
            <div className="rounded-lg border border-border bg-surface-muted p-6 text-xs text-stone-600 space-y-2">
              <p className="font-semibold text-stone-800 text-sm">
                Pickup & Event Coverage
              </p>
              <p>
                Our store is conveniently located on Regal Row in Dallas (Suite #107). Full-service and drop-off catering arrangements are available for venues, residences, and offices throughout Dallas and surrounding communities.
              </p>
            </div>
          </div>

          {/* Catering Consultation & Inquiry Form Container */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 lg:p-10 shadow-subtle space-y-6">
              <div>
                <Badge variant="brown" size="sm">
                  Inquiry Form
                </Badge>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-2">
                  Send a Message or Catering Request
                </h2>
                <p className="text-sm text-stone-600 mt-1">
                  Fill out your details below. For urgent orders, please call us directly at {siteConfig.phoneDisplay}.
                </p>
              </div>

              {/* Form Presentation */}
              <form className="space-y-4" action="#">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Full Name" htmlFor="name" required>
                    <Input id="name" name="name" placeholder="Your full name" required />
                  </FormField>
                  <FormField label="Phone Number" htmlFor="phone" required>
                    <Input id="phone" name="phone" type="tel" placeholder="(469) 733-7701" required />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Email Address" htmlFor="email" required>
                    <Input id="email" name="email" type="email" placeholder="you@example.com" required />
                  </FormField>
                  <FormField label="Inquiry Type" htmlFor="type" required>
                    <Select
                      id="type"
                      name="type"
                      defaultValue="catering"
                      options={[
                        { value: "catering", label: "Catering Event Quote" },
                        { value: "pickup", label: "Pickup Order Question" },
                        { value: "general", label: "General Feedback / Other" },
                      ]}
                    />
                  </FormField>
                </div>

                <FormField label="Your Message or Event Details" htmlFor="message" required helperText="For catering, please include your expected date, approximate guest count, and preferred dishes.">
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your event, guest count, or questions..."
                    required
                  />
                </FormField>

                <div className="pt-2">
                  <Button variant="primary" size="lg" fullWidth type="button">
                    Submit Inquiry
                  </Button>
                </div>

                <p className="text-[11px] text-stone-500 text-center">
                  Direct email:{" "}
                  <a href={`mailto:${siteConfig.email}`} className="text-brand-orange hover:underline font-medium">
                    {siteConfig.email}
                  </a>{" "}
                  &bull; Store: {siteConfig.location}
                </p>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
