"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import { CheckIcon, XIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

const GUEST_COUNT_PRESETS = ["Under 25", "25–50", "51–100", "100–200", "200+"];

const OCCASIONS = [
  "Wedding & Engagement",
  "Birthday / Anniversary",
  "Corporate / Office Gathering",
  "Church / Community Event",
  "Private Family Feast",
  "Other Celebration",
];

const SERVICE_STYLES = [
  {
    id: "drop-off",
    title: "Party Trays Drop-Off",
    desc: "Freshly prepared food delivered or ready for pickup in party-sized trays.",
  },
  {
    id: "chafing-buffet",
    title: "Full Buffet with Chafing Dishes",
    desc: "Complete buffet presentation with chafing dish warmers to keep dishes piping hot.",
  },
  {
    id: "staffed-service",
    title: "Staffed Buffet Service",
    desc: "Dedicated catering team to assist with service, carving, and guest care.",
  },
  {
    id: "custom-undecided",
    title: "Custom / Undecided",
    desc: "Discuss options during our consultation to find the perfect fit.",
  },
];

const BUDGET_OPTIONS = [
  "Under $30 per guest",
  "$30 to $50 per guest",
  "$50 to $75 per guest",
  "$75+ per guest",
  "Flexible / Custom Budget",
];

const POPULAR_MENU_ITEMS = [
  "Party Jollof Rice",
  "Nigerian Fried Rice",
  "Traditional Egusi Soup",
  "Signature Efo Riro",
  "Ofada Sauce & White Rice",
  "Ayamase Sauce",
  "Peppered Chicken & Turkey",
  "Asun (Spicy Goat Meat)",
  "Peppered Tilapia / Croaker",
  "Sweet Puff Puff & Samosas",
  "Fried Sweet Plantain (Dodo)",
  "Ewa Agoyin & Fried Fish",
  "Spicy Pepper Soup",
  "Peppered Snail",
];

export interface CateringFormData {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  guestCount: string;
  customGuestCount: string;
  occasion: string;
  serviceStyle: string;
  venueLocation: string;
  budgetRange: string;
  menuPreferences: string[];
  dietaryRestrictions: string;
  notes: string;
}

export interface CateringInquiryFormProps {
  onClose?: () => void;
  isModal?: boolean;
}

export function CateringInquiryForm({ onClose, isModal = false }: CateringInquiryFormProps = {}) {
  const [formData, setFormData] = useState<CateringFormData>({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    guestCount: "25–50",
    customGuestCount: "",
    occasion: "Wedding & Engagement",
    serviceStyle: "Full Buffet with Chafing Dishes",
    venueLocation: "",
    budgetRange: "$30 to $50 per guest",
    menuPreferences: ["Party Jollof Rice", "Peppered Chicken & Turkey", "Fried Sweet Plantain (Dodo)"],
    dietaryRestrictions: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const toggleMenuItem = (dish: string) => {
    setFormData((prev) => {
      const exists = prev.menuPreferences.includes(dish);
      return {
        ...prev,
        menuPreferences: exists
          ? prev.menuPreferences.filter((item) => item !== dish)
          : [...prev.menuPreferences, dish],
      };
    });
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }

    const emailTrim = formData.email.trim();
    if (!emailTrim) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (!formData.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    } else if (phoneDigits.length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (!formData.eventDate.trim()) {
      nextErrors.eventDate = "Please choose a preferred event date.";
    }

    const effectiveGuestCount = formData.customGuestCount.trim() || formData.guestCount;
    if (!effectiveGuestCount) {
      nextErrors.guestCount = "Please select or enter an estimated guest count.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const effectiveGuestCount = formData.customGuestCount.trim() || formData.guestCount;

      const response = await fetch("/api/catering-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          eventDate: formData.eventDate.trim(),
          guestCount: effectiveGuestCount,
          occasion: formData.occasion,
          serviceStyle: formData.serviceStyle,
          venueLocation: formData.venueLocation.trim(),
          budgetRange: formData.budgetRange,
          menuPreferences: formData.menuPreferences,
          dietaryRestrictions: formData.dietaryRestrictions.trim(),
          notes: formData.notes.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit catering inquiry.");
      }

      setIsSubmitted(true);
    } catch (err: unknown) {
      console.error("[CateringInquiryForm] Submission error:", err);
      setServerError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again or call us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setServerError(null);
    setErrors({});
  };

  return (
    <div id="inquiry-form" className={cn("scroll-mt-24", isModal && "w-full")}>
      <div className={cn("bg-white overflow-hidden", isModal ? "rounded-none" : "rounded-2xl border border-stone-200/90 shadow-xl")}>
        {/* Form Header Banner */}
        <div className="bg-stone-900 text-white p-6 sm:p-10 border-b border-brand-orange/30 relative">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2 text-stone-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              aria-label="Close catering inquiry form"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
          <div className="max-w-2xl pr-8 sm:pr-12">
            <Badge variant="orange" size="sm" className="mb-3">
              Catering Inquiry &bull; Dallas-Fort Worth
            </Badge>
            <h2 id="catering-modal-title" className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-brand-peach">
              Inquire About Our Catering Service
            </h2>
            <p className="mt-2 text-stone-300 text-sm sm:text-base leading-relaxed">
              Tell us about your occasion, guest count, and culinary preferences. Our team will review your inquiry and provide a tailored proposal within 24 to 48 hours.
            </p>
          </div>
        </div>

        {/* Form Body or Success State */}
        <div className="p-6 sm:p-10">
          {isSubmitted ? (
            <div className="max-w-xl mx-auto py-8 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-20 h-20 bg-brand-peach/30 border-2 border-brand-orange text-brand-orange rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckIcon className="w-10 h-10 stroke-[3]" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                  Inquiry Successfully Received
                </span>
                <h3 className="font-serif text-3xl font-bold text-stone-900">
                  Thank You, {formData.name}!
                </h3>
                <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                  We have received your catering consultation request for{" "}
                  <strong className="text-stone-900">{formData.eventDate}</strong> (
                  <strong className="text-stone-900">
                    {formData.customGuestCount || formData.guestCount}
                  </strong>
                  ).
                </p>
              </div>

              {/* Inquiry Details Card */}
              <div className="bg-[#FDFBF7] border border-stone-200/80 rounded-xl p-5 text-left text-xs sm:text-sm text-stone-700 space-y-2.5">
                <p className="font-bold uppercase tracking-wider text-stone-900 text-xs border-b border-stone-200/60 pb-2">
                  Inquiry Summary
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-stone-500">Occasion:</span>{" "}
                    <span className="font-semibold text-stone-900">{formData.occasion}</span>
                  </div>
                  <div>
                    <span className="text-stone-500">Service:</span>{" "}
                    <span className="font-semibold text-stone-900">{formData.serviceStyle}</span>
                  </div>
                  <div>
                    <span className="text-stone-500">Email:</span>{" "}
                    <span className="font-semibold text-stone-900">{formData.email}</span>
                  </div>
                  <div>
                    <span className="text-stone-500">Phone:</span>{" "}
                    <span className="font-semibold text-stone-900">{formData.phone}</span>
                  </div>
                </div>
                {formData.menuPreferences.length > 0 && (
                  <div className="pt-2 text-xs">
                    <span className="text-stone-500 block mb-1">Dishes of Interest:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {formData.menuPreferences.map((d) => (
                        <span
                          key={d}
                          className="bg-brand-peach/30 text-stone-900 px-2 py-0.5 rounded text-[11px] font-medium"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 leading-relaxed text-left">
                <strong>Next Step:</strong> Our culinary director reviews every inquiry personally. We will reach out via email or phone within 24–48 hours with menu suggestions and quote estimates. For immediate assistance, feel free to call us at{" "}
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                  className="font-bold underline text-brand-orange"
                >
                  {siteConfig.phoneDisplay}
                </a>
                .
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                {onClose ? (
                  <Button variant="primary" size="md" onClick={onClose}>
                    Done / Close
                  </Button>
                ) : (
                  <Button variant="primary" size="md" onClick={handleReset}>
                    Submit Another Inquiry
                  </Button>
                )}
                <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>
                  <Button variant="outline" size="md">
                    Call: {siteConfig.phoneDisplay}
                  </Button>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              {serverError && (
                <Alert variant="error" title="Submission Issue">
                  {serverError}
                </Alert>
              )}

              {/* SECTION 1: CONTACT INFORMATION */}
              <div className="space-y-4">
                <div className="border-b border-stone-200/80 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                    Step 01
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                    Your Contact Details
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="c-name"
                      className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      placeholder="e.g. Jane Adebayo"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: "" });
                      }}
                      className={cn(
                        "w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white focus:outline-none transition-colors",
                        errors.name
                          ? "border-red-500 ring-1 ring-red-500"
                          : "border-stone-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                      )}
                    />
                    {errors.name && (
                      <p className="text-red-600 text-xs mt-1 font-medium">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="c-email"
                      className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      className={cn(
                        "w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white focus:outline-none transition-colors",
                        errors.email
                          ? "border-red-500 ring-1 ring-red-500"
                          : "border-stone-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                      )}
                    />
                    {errors.email && (
                      <p className="text-red-600 text-xs mt-1 font-medium">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="c-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      placeholder="(469) 000-0000"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: "" });
                      }}
                      className={cn(
                        "w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white focus:outline-none transition-colors",
                        errors.phone
                          ? "border-red-500 ring-1 ring-red-500"
                          : "border-stone-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                      )}
                    />
                    {errors.phone && (
                      <p className="text-red-600 text-xs mt-1 font-medium">{errors.phone}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION 2: EVENT LOGISTICS & GUEST COUNT */}
              <div className="space-y-4">
                <div className="border-b border-stone-200/80 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                    Step 02
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                    Event Date, Occasion &amp; Guests
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Event Date */}
                  <div>
                    <label
                      htmlFor="c-date"
                      className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      Preferred Event Date *
                    </label>
                    <input
                      id="c-date"
                      type="date"
                      required
                      value={formData.eventDate}
                      onChange={(e) => {
                        setFormData({ ...formData, eventDate: e.target.value });
                        if (errors.eventDate) setErrors({ ...errors, eventDate: "" });
                      }}
                      className={cn(
                        "w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white focus:outline-none transition-colors",
                        errors.eventDate
                          ? "border-red-500 ring-1 ring-red-500"
                          : "border-stone-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                      )}
                    />
                    {errors.eventDate && (
                      <p className="text-red-600 text-xs mt-1 font-medium">{errors.eventDate}</p>
                    )}
                  </div>

                  {/* Occasion */}
                  <div>
                    <label
                      htmlFor="c-occasion"
                      className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      Occasion / Celebration Type *
                    </label>
                    <select
                      id="c-occasion"
                      value={formData.occasion}
                      onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm bg-white focus:border-brand-orange focus:ring-1 focus:ring-brand-orange focus:outline-none"
                    >
                      {OCCASIONS.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Guest Count Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                    Estimated Guest Count *
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {GUEST_COUNT_PRESETS.map((preset) => {
                      const isSelected =
                        formData.guestCount === preset && !formData.customGuestCount;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              guestCount: preset,
                              customGuestCount: "",
                            })
                          }
                          className={cn(
                            "py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center",
                            isSelected
                              ? "bg-brand-orange text-white border-brand-orange shadow-sm scale-[1.02]"
                              : "bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200"
                          )}
                        >
                          {preset}
                        </button>
                      );
                    })}
                    <input
                      type="text"
                      placeholder="Custom #"
                      value={formData.customGuestCount}
                      onChange={(e) =>
                        setFormData({ ...formData, customGuestCount: e.target.value })
                      }
                      className="py-2 px-3 rounded-xl text-xs border border-stone-300 text-center bg-white focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                      aria-label="Custom guest count"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 3: SERVICE STYLE */}
              <div className="space-y-4">
                <div className="border-b border-stone-200/80 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                    Step 03
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                    Preferred Service Format
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SERVICE_STYLES.map((style) => {
                    const isSelected = formData.serviceStyle === style.title;
                    return (
                      <div
                        key={style.id}
                        onClick={() => setFormData({ ...formData, serviceStyle: style.title })}
                        className={cn(
                          "p-4 rounded-xl border text-left cursor-pointer transition-all flex flex-col justify-between",
                          isSelected
                            ? "bg-amber-50/70 border-brand-orange ring-1 ring-brand-orange shadow-xs"
                            : "bg-white border-stone-200 hover:border-stone-300"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-bold text-stone-900">{style.title}</h4>
                          <span
                            className={cn(
                              "w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5",
                              isSelected
                                ? "bg-brand-orange border-brand-orange text-white"
                                : "border-stone-300"
                            )}
                          >
                            {isSelected && <CheckIcon className="w-2.5 h-2.5 stroke-[3]" />}
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 mt-1 leading-relaxed">{style.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 4: MENU FAVORITES & DIETARY */}
              <div className="space-y-4">
                <div className="border-b border-stone-200/80 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                    Step 04
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                    Dishes of Interest &amp; Menu Vision
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Select dishes you would love to feature (you can customize the final menu during consultation).
                  </p>
                </div>

                {/* Dish Tags */}
                <div className="flex flex-wrap gap-2">
                  {POPULAR_MENU_ITEMS.map((dish) => {
                    const isSelected = formData.menuPreferences.includes(dish);
                    return (
                      <button
                        key={dish}
                        type="button"
                        onClick={() => toggleMenuItem(dish)}
                        className={cn(
                          "py-1.5 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5",
                          isSelected
                            ? "bg-brand-peach/40 text-brand-brown border-brand-orange/60 shadow-xs"
                            : "bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200"
                        )}
                      >
                        <span>{dish}</span>
                        {isSelected && <XIcon className="w-2.5 h-2.5 text-brand-orange stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {/* Venue Location */}
                  <div>
                    <label
                      htmlFor="c-venue"
                      className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      Venue / City / Location
                    </label>
                    <input
                      id="c-venue"
                      type="text"
                      placeholder="e.g. Dallas, Plano, Arlington, Residence"
                      value={formData.venueLocation}
                      onChange={(e) => setFormData({ ...formData, venueLocation: e.target.value })}
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm bg-white focus:border-brand-orange focus:ring-1 focus:ring-brand-orange focus:outline-none"
                    />
                  </div>

                  {/* Budget */}
                  <div>
                    <label
                      htmlFor="c-budget"
                      className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                    >
                      Estimated Budget Range
                    </label>
                    <select
                      id="c-budget"
                      value={formData.budgetRange}
                      onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm bg-white focus:border-brand-orange focus:ring-1 focus:ring-brand-orange focus:outline-none"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Dietary Restrictions */}
                <div>
                  <label
                    htmlFor="c-dietary"
                    className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                  >
                    Dietary Restrictions / Allergies (Optional)
                  </label>
                  <input
                    id="c-dietary"
                    type="text"
                    placeholder="e.g. No shellfish, halal meats requested, nut allergies..."
                    value={formData.dietaryRestrictions}
                    onChange={(e) =>
                      setFormData({ ...formData, dietaryRestrictions: e.target.value })
                    }
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm bg-white focus:border-brand-orange focus:ring-1 focus:ring-brand-orange focus:outline-none"
                  />
                </div>

                {/* Additional Notes */}
                <div>
                  <label
                    htmlFor="c-notes"
                    className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5"
                  >
                    Additional Notes &amp; Special Requests
                  </label>
                  <textarea
                    id="c-notes"
                    rows={4}
                    placeholder="Tell us any special requests, event timing, delivery preferences, or specific styling ideas..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full rounded-xl border border-stone-300 p-3.5 text-sm bg-white focus:border-brand-orange focus:ring-1 focus:ring-brand-orange focus:outline-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Button
                  type="submit"
                  size="lg"
                  variant="primary"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto sm:px-12 py-3.5 shadow-warm text-base font-bold cursor-pointer"
                >
                  {isSubmitting ? "Submitting Your Inquiry..." : "Submit Catering Inquiry →"}
                </Button>
                <p className="text-xs text-stone-500 text-center sm:text-right max-w-sm">
                  Submitting does not commit you to an order. We review and send a detailed proposal first.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
