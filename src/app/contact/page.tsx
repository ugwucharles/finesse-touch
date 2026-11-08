import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { LocationIcon, PhoneIcon, MailIcon } from "@/components/ui/Icons";
import { ContactInquiryForm } from "@/components/contact/ContactInquiryForm";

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
                  <div className="h-10 w-10 rounded-full bg-brand-brown/15 text-brand-brown flex items-center justify-center shrink-0">
                    <LocationIcon className="w-5 h-5" />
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
                  <div className="h-10 w-10 rounded-full bg-brand-orange/15 text-brand-orange flex items-center justify-center shrink-0">
                    <PhoneIcon className="w-5 h-5" />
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
                  <div className="h-10 w-10 rounded-full bg-brand-peach/30 text-brand-brown flex items-center justify-center shrink-0">
                    <MailIcon className="w-5 h-5" />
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
                    <span className="inline-flex items-center gap-2">
                      <LocationIcon className="w-4 h-4" />
                      Get Driving Directions
                    </span>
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
            <Suspense
              fallback={
                <div className="rounded-lg border border-border bg-surface p-8 text-center text-sm text-stone-500">
                  Loading inquiry form...
                </div>
              }
            >
              <ContactInquiryForm />
            </Suspense>
          </div>
        </div>
      </Container>
    </div>
  );
}
