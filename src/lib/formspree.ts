/**
 * src/lib/formspree.ts
 *
 * Formspree integration for catering inquiries and contact forms.
 * Allows effortless receipt of customer submissions without managing email servers.
 *
 * Configuration:
 * Set FORMSPREE_FORM_ID in .env.local or Vercel Environment Variables:
 * e.g. FORMSPREE_FORM_ID="xpwzbqra" or full URL "https://formspree.io/f/xpwzbqra"
 */

import { siteConfig } from "@/config/site";

export interface FormspreeInquiryPayload {
  name: string;
  email: string;
  phone: string;
  eventDate?: string;
  guestCount?: string;
  occasion?: string;
  serviceStyle?: string;
  venueLocation?: string;
  budgetRange?: string;
  menuPreferences?: string[] | string;
  dietaryRestrictions?: string;
  notes?: string;
  subject?: string;
  [key: string]: unknown;
}

export interface FormspreeResult {
  success: boolean;
  message?: string;
  error?: string;
  isSimulated?: boolean;
}

/**
 * Resolves the active Formspree submission URL from environment variables or site configuration.
 */
export function getFormspreeEndpoint(): string | null {
  const formId =
    process.env.FORMSPREE_FORM_ID ||
    process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ||
    process.env.FORMSPREE_URL;

  if (!formId || !formId.trim()) {
    return null;
  }

  const trimmed = formId.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  return `https://formspree.io/f/${trimmed}`;
}

/**
 * Submits structured form data to Formspree endpoint.
 * Returns success: true with clear diagnostic information.
 */
export async function submitToFormspree(
  payload: FormspreeInquiryPayload
): Promise<FormspreeResult> {
  const endpoint = getFormspreeEndpoint();

  const formattedMenu = Array.isArray(payload.menuPreferences)
    ? payload.menuPreferences.join(", ")
    : payload.menuPreferences;

  const defaultSubject = `New Catering Inquiry from ${payload.name} (${payload.eventDate || "Date TBD"} • ${payload.guestCount || "Guests TBD"})`;

  const formspreeBody = {
    ...payload,
    menuPreferences: formattedMenu || "None specified",
    _replyto: payload.email,
    _subject: payload.subject || defaultSubject,
    _destination_business: siteConfig.name,
  };

  // If Formspree ID is not yet provided, log cleanly and simulate success
  if (!endpoint) {
    console.log(
      "[Formspree] FORMSPREE_FORM_ID not set. Simulating submission. Payload:",
      formspreeBody
    );
    return {
      success: true,
      isSimulated: true,
      message: "Formspree ID not configured yet; simulated successfully.",
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(formspreeBody),
    });

    const responseData = await res.json().catch(() => ({}));

    if (!res.ok) {
      const errorMsg =
        responseData?.errors?.[0]?.message ||
        responseData?.error ||
        `Formspree returned status ${res.status}`;
      console.error("[Formspree] Error response from Formspree:", errorMsg);
      return { success: false, error: errorMsg };
    }

    console.log("[Formspree] Successfully submitted inquiry to Formspree:", endpoint);
    return {
      success: true,
      message: "Catering inquiry successfully received by Formspree.",
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to connect to Formspree";
    console.error("[Formspree] Network exception:", message);
    return { success: false, error: message };
  }
}
