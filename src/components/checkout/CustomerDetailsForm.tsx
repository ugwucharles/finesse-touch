"use client";

import React from "react";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import type { CustomerDetails } from "@/types";

interface CustomerDetailsFormProps {
  details: CustomerDetails;
  onChange: (details: CustomerDetails) => void;
  errors: Partial<Record<keyof CustomerDetails, string>>;
}

export function CustomerDetailsForm({
  details,
  onChange,
  errors,
}: CustomerDetailsFormProps) {
  const handleChange = (field: keyof CustomerDetails, value: string) => {
    onChange({
      ...details,
      [field]: value,
    });
  };

  return (
    <div className="bg-surface rounded-xl border border-border p-6 shadow-subtle space-y-5">
      <div className="border-b border-border-subtle pb-3">
        <h2 className="font-serif font-bold text-lg sm:text-xl text-brand-brown">
          Pickup Contact Details
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
          We will send your order confirmation and notify you when your meal is ready for pickup.
        </p>
      </div>

      <div className="space-y-4">
        {/* Full Name */}
        <FormField
          label="Full Name"
          htmlFor="customer-fullName"
          required
          error={errors.fullName}
        >
          <Input
            id="customer-fullName"
            type="text"
            placeholder="e.g. Amara Okafor"
            value={details.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            error={Boolean(errors.fullName)}
            autoComplete="name"
          />
        </FormField>

        {/* Email & Phone grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Email Address"
            htmlFor="customer-email"
            required
            error={errors.email}
            helperText="Receipt will be sent here."
          >
            <Input
              id="customer-email"
              type="email"
              placeholder="name@example.com"
              value={details.email}
              onChange={(e) => handleChange("email", e.target.value)}
              error={Boolean(errors.email)}
              autoComplete="email"
            />
          </FormField>

          <FormField
            label="Phone Number"
            htmlFor="customer-phone"
            required
            error={errors.phone}
            helperText="For order readiness updates."
          >
            <Input
              id="customer-phone"
              type="tel"
              placeholder="(469) 733-7701"
              value={details.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              error={Boolean(errors.phone)}
              autoComplete="tel"
            />
          </FormField>
        </div>

        {/* Pickup Notes */}
        <FormField
          label="Pickup Notes & Dietary Requests (Optional)"
          htmlFor="customer-notes"
          helperText="E.g., estimated pickup time, extra pepper, or dietary requests."
        >
          <Textarea
            id="customer-notes"
            rows={3}
            placeholder="Add any special preparation requests or notes for our kitchen team..."
            value={details.notes || ""}
            onChange={(e) => handleChange("notes", e.target.value)}
          />
        </FormField>
      </div>
    </div>
  );
}
