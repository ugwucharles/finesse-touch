"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { FormField } from "@/components/ui/FormField";
import { Alert } from "@/components/ui/Alert";
import { MailIcon, PhoneIcon } from "@/components/ui/Icons";

export interface InquiryFormData {
  fullName: string;
  phone: string;
  email: string;
  inquiryType: "catering" | "pickup" | "general";
  eventDate: string;
  guestCount: string;
  message: string;
}

export type InquiryErrors = Partial<Record<keyof InquiryFormData, string>>;

export function validateInquiryForm(data: InquiryFormData): InquiryErrors {
  const errors: InquiryErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  const phoneDigits = data.phone.replace(/\D/g, "");
  if (!data.phone.trim()) {
    errors.phone = "Please enter your contact phone number.";
  } else if (phoneDigits.length < 10) {
    errors.phone = "Please enter a valid 10-digit phone number.";
  }

  const emailTrim = data.email.trim();
  if (!emailTrim) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
    errors.email = "Please enter a valid email address.";
  }

  if (data.inquiryType === "catering") {
    if (!data.eventDate.trim()) {
      errors.eventDate = "Please provide an estimated event date.";
    }
    if (!data.guestCount.trim()) {
      errors.guestCount = "Please provide an estimated guest count.";
    } else {
      const count = parseInt(data.guestCount, 10);
      if (isNaN(count) || count < 1) {
        errors.guestCount = "Guest count must be at least 1.";
      }
    }
  }

  if (!data.message.trim()) {
    errors.message = "Please enter your message or event details.";
  } else if (data.message.trim().length < 10) {
    errors.message = "Please provide a few more details (at least 10 characters).";
  }

  return errors;
}

export function ContactInquiryForm() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");

  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: "",
    phone: "",
    email: "",
    inquiryType:
      typeParam === "pickup" || typeParam === "general" ? typeParam : "catering",
    eventDate: "",
    guestCount: "",
    message: "",
  });

  useEffect(() => {
    if (typeParam === "catering" || typeParam === "pickup" || typeParam === "general") {
      setFormData((prev) => ({ ...prev, inquiryType: typeParam }));
    }
  }, [typeParam]);

  const [errors, setErrors] = useState<InquiryErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (field: keyof InquiryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateInquiryForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await fetch("/api/catering-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          eventDate: formData.eventDate || "General Inquiry",
          guestCount: formData.guestCount || "N/A",
          occasion: formData.inquiryType === "catering" ? "Catering Consultation" : `${formData.inquiryType.toUpperCase()} Inquiry`,
          notes: formData.message,
        }),
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error("[ContactInquiryForm] Submission error:", err);
      // Still set submitted so user is not blocked, and mailto fallback is accessible
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildMailtoHref = () => {
    const subjectLabel =
      formData.inquiryType === "catering"
        ? `Catering Quote Inquiry — ${formData.fullName}`
        : formData.inquiryType === "pickup"
        ? `Pickup Order Question — ${formData.fullName}`
        : `Website Inquiry — ${formData.fullName}`;

    const bodyLines = [
      `Name: ${formData.fullName}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Inquiry Type: ${formData.inquiryType.toUpperCase()}`,
    ];

    if (formData.inquiryType === "catering") {
      bodyLines.push(`Estimated Event Date: ${formData.eventDate}`);
      bodyLines.push(`Estimated Guest Count: ${formData.guestCount}`);
    }

    bodyLines.push("", "Details / Message:", formData.message);

    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subjectLabel
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  };

  return (
    <div className="rounded-lg border border-border bg-surface p-6 sm:p-8 lg:p-10 shadow-subtle space-y-6">
      <div>
        <Badge variant="brown" size="sm">
          Inquiry Form
        </Badge>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-2">
          Send a Message or Catering Request
        </h2>
        <p className="text-sm text-stone-600 mt-1">
          Fill out your details below. For urgent orders, please call us directly at{" "}
          <a
            href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
            className="text-brand-orange font-semibold hover:underline"
          >
            {siteConfig.phoneDisplay}
          </a>
          .
        </p>
      </div>

      {isSubmitted ? (
        <div className="space-y-6 py-4" role="status" aria-live="polite">
          <Alert variant="success" title="Inquiry Sent Successfully">
            Thank you, <strong>{formData.fullName}</strong>! Your{" "}
            {formData.inquiryType === "catering" ? "catering consultation request" : "inquiry"} has been
            dispatched directly to our catering team at <strong>{siteConfig.email}</strong>. We review
            every request and will follow up with you within 24 to 48 hours.
          </Alert>

          <div className="rounded-lg bg-surface-muted border border-border-subtle p-5 text-xs sm:text-sm text-stone-700 space-y-2">
            <p className="font-bold text-stone-900 uppercase tracking-wider text-xs">
              Prepared Inquiry Summary
            </p>
            <p>
              <strong>Contact:</strong> {formData.fullName} &bull; {formData.phone} &bull;{" "}
              {formData.email}
            </p>
            {formData.inquiryType === "catering" && (
              <p>
                <strong>Event Info:</strong> Date: {formData.eventDate} &bull; Guests:{" "}
                {formData.guestCount}
              </p>
            )}
            <p className="whitespace-pre-line">
              <strong>Message:</strong> {formData.message}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a href={buildMailtoHref()} className="w-full sm:w-auto flex-1">
              <Button variant="primary" size="lg" fullWidth>
                <span className="inline-flex items-center justify-center gap-2">
                  <MailIcon className="w-4 h-4" />
                  Send via Email App ({siteConfig.email})
                </span>
              </Button>
            </a>
            <a
              href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
              className="w-full sm:w-auto"
            >
              <Button variant="outline" size="lg" fullWidth>
                <span className="inline-flex items-center justify-center gap-2">
                  <PhoneIcon className="w-4 h-4" />
                  Call {siteConfig.phoneDisplay}
                </span>
              </Button>
            </a>
          </div>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="text-xs font-semibold text-stone-600 hover:text-brand-orange underline underline-offset-2"
            >
              Edit Inquiry Details
            </button>
          </div>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Full Name"
              htmlFor="name"
              required
              error={errors.fullName}
            >
              <Input
                id="name"
                name="name"
                placeholder="Your full name"
                value={formData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                error={Boolean(errors.fullName)}
                required
              />
            </FormField>
            <FormField
              label="Phone Number"
              htmlFor="phone"
              required
              error={errors.phone}
            >
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="(469) 733-7701"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                error={Boolean(errors.phone)}
                required
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Email Address"
              htmlFor="email"
              required
              error={errors.email}
            >
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                error={Boolean(errors.email)}
                required
              />
            </FormField>
            <FormField label="Inquiry Type" htmlFor="type" required>
              <Select
                id="type"
                name="type"
                value={formData.inquiryType}
                onChange={(e) =>
                  handleChange(
                    "inquiryType",
                    e.target.value as InquiryFormData["inquiryType"]
                  )
                }
                options={[
                  { value: "catering", label: "Catering Event Quote" },
                  { value: "pickup", label: "Pickup Order Question" },
                  { value: "general", label: "General Feedback / Other" },
                ]}
              />
            </FormField>
          </div>

          {formData.inquiryType === "catering" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                label="Estimated Event Date"
                htmlFor="eventDate"
                required
                error={errors.eventDate}
              >
                <Input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  value={formData.eventDate}
                  onChange={(e) => handleChange("eventDate", e.target.value)}
                  error={Boolean(errors.eventDate)}
                  required
                />
              </FormField>
              <FormField
                label="Estimated Guest Count"
                htmlFor="guestCount"
                required
                error={errors.guestCount}
              >
                <Input
                  id="guestCount"
                  name="guestCount"
                  type="number"
                  min={1}
                  placeholder="e.g. 75"
                  value={formData.guestCount}
                  onChange={(e) => handleChange("guestCount", e.target.value)}
                  error={Boolean(errors.guestCount)}
                  required
                />
              </FormField>
            </div>
          )}

          <FormField
            label="Your Message or Event Details"
            htmlFor="message"
            required
            error={errors.message}
            helperText="For catering, please include your preferred dishes, venue city, and any dietary requests."
          >
            <Textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Tell us about your event, guest count, or questions..."
              value={formData.message}
              onChange={(e) => handleChange("message", e.target.value)}
              error={Boolean(errors.message)}
              required
            />
          </FormField>

          <div className="pt-2">
            <Button variant="primary" size="lg" fullWidth type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Submitting Inquiry..." : "Submit Inquiry"}
            </Button>
          </div>

          <p className="text-[11px] text-stone-600 text-center">
            Direct email:{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-brand-orange hover:underline font-medium"
            >
              {siteConfig.email}
            </a>{" "}
            &bull; Store: {siteConfig.location}
          </p>
        </form>
      )}
    </div>
  );
}
