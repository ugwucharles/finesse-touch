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
  title: "Contact Us & Catering Inquiries | Finesse Touch Catering | Dallas, TX",
  description:
    "Get in touch with Finesse Touch Catering in Dallas, Texas. Call (469) 733-7701 or email finessetouch2018@gmail.com for food orders, catering consultations, and inquiries.",
};

export default function ContactPage() {
  return (
    <div className="py-8 sm:py-12">
      <Container size="wide">
        {/* Page Header */}
        <div className="max-w-3xl space-y-4 mb-12">
          <Badge variant="orange" size="sm">
            Dallas, Texas &bull; Direct Contact
          </Badge>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-brown">
            Contact & Catering Inquiries
          </h1>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            We are always happy to hear from you. Whether you have a question about our menu, need to place a pickup order, or want to discuss catering for an upcoming celebration, reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16">
          {/* Contact Details & Location Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 shadow-subtle space-y-6">
              <h2 className="font-serif text-2xl font-bold text-stone-900">
                Direct Contact Information
              </h2>

              <div className="space-y-4 text-sm">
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
                      Call for instant questions or immediate pickup ordering.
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
                      Ideal for catering RFQs, event menus, and general questions.
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-brand-brown/15 text-brand-brown flex items-center justify-center font-bold text-base shrink-0">
                    📍
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900">Kitchen & Pickup Region</p>
                    <p className="text-stone-700 font-medium">{siteConfig.location}</p>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Fulfilling pickup orders across the Dallas-Fort Worth metroplex.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex flex-col gap-3">
                <Link href={siteConfig.links.orderOnline}>
                  <Button variant="primary" fullWidth size="md">
                    Order Food for Pickup
                  </Button>
                </Link>
                <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>
                  <Button variant="outline" fullWidth size="md">
                    Call Kitchen Directly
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
                All regular orders are scheduled for pickup in Dallas, TX. Full-service and drop-off catering arrangements are available for venues, residences, and offices throughout Dallas and surrounding communities.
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
                    <Input id="phone" name="phone" type="tel" placeholder="(469) 000-0000" required />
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
                  Notice: Automated form email routing is being activated. You may also reach us directly at{" "}
                  <a href={`mailto:${siteConfig.email}`} className="text-brand-orange hover:underline font-medium">
                    {siteConfig.email}
                  </a>.
                </p>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
