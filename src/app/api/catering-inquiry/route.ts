import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";
import { submitToFormspree } from "@/lib/formspree";
import { siteConfig } from "@/config/site";

export interface CateringInquiryRequestBody {
  name?: string;
  email?: string;
  phone?: string;
  eventDate?: string;
  guestCount?: string;
  occasion?: string;
  serviceStyle?: string;
  venueLocation?: string;
  budgetRange?: string;
  menuPreferences?: string[];
  dietaryRestrictions?: string;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body: CateringInquiryRequestBody = await request.json();
    const {
      name,
      email,
      phone,
      eventDate,
      guestCount,
      occasion,
      serviceStyle,
      venueLocation,
      budgetRange,
      menuPreferences = [],
      dietaryRestrictions,
      notes,
    } = body;

    // Validate required fields
    if (!name?.trim()) {
      return NextResponse.json({ error: "Please provide your full name." }, { status: 400 });
    }
    if (!email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }
    const cleanPhone = (phone || "").replace(/\D/g, "");
    if (!cleanPhone || cleanPhone.length < 7) {
      return NextResponse.json({ error: "Please provide a valid phone number." }, { status: 400 });
    }
    if (!eventDate?.trim()) {
      return NextResponse.json({ error: "Please provide an estimated event date." }, { status: 400 });
    }
    if (!guestCount?.trim()) {
      return NextResponse.json({ error: "Please provide an estimated guest count." }, { status: 400 });
    }

    const emailSubject = `New Catering Inquiry from ${name.trim()} (${eventDate.trim()} • ${guestCount.trim()} Guests)`;

    const dishesListHtml =
      menuPreferences.length > 0
        ? menuPreferences
            .map(
              (dish) =>
                `<span style="display: inline-block; background-color: #FFF2EB; color: #CC4E00; border: 1px solid #F9C7B0; border-radius: 6px; padding: 4px 10px; font-size: 12px; font-weight: 600; margin: 3px 4px 3px 0;">${dish}</span>`
            )
            .join(" ")
        : '<em style="color: #6b7280;">No specific dishes selected yet</em>';

    const htmlContent = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden; color: #1c1917;">
        
        <!-- Header Banner -->
        <div style="background-color: #75371F; padding: 28px 24px; text-align: center; border-bottom: 4px solid #CC4E00;">
          <h1 style="color: #F9C7B0; margin: 0; font-size: 20px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;">
            ${siteConfig.name}
          </h1>
          <p style="color: #ffffff; opacity: 0.9; margin: 6px 0 0 0; font-size: 14px; font-weight: 500;">
            New Event & Catering Consultation Request
          </p>
        </div>

        <div style="padding: 28px 24px;">
          
          <!-- Client Details -->
          <h2 style="font-size: 15px; font-weight: 700; color: #75371F; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 12px 0; border-bottom: 1px solid #f3f4f6; padding-bottom: 6px;">
            Client Information
          </h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 24px;">
            <tr>
              <td style="padding: 6px 0; color: #6b7280; width: 35%;"><strong>Name:</strong></td>
              <td style="padding: 6px 0; color: #1c1917; font-weight: 600;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #6b7280;"><strong>Email:</strong></td>
              <td style="padding: 6px 0;"><a href="mailto:${email}" style="color: #CC4E00; text-decoration: none; font-weight: 600;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #6b7280;"><strong>Phone:</strong></td>
              <td style="padding: 6px 0; color: #1c1917;"><a href="tel:${cleanPhone}" style="color: #1c1917; text-decoration: none; font-weight: 600;">${phone}</a></td>
            </tr>
          </table>

          <!-- Event Details -->
          <h2 style="font-size: 15px; font-weight: 700; color: #75371F; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 12px 0; border-bottom: 1px solid #f3f4f6; padding-bottom: 6px;">
            Event Specifics
          </h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 24px;">
            <tr>
              <td style="padding: 6px 0; color: #6b7280; width: 35%;"><strong>Event Date:</strong></td>
              <td style="padding: 6px 0; color: #1c1917; font-weight: 600;">${eventDate}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #6b7280;"><strong>Guest Count:</strong></td>
              <td style="padding: 6px 0; color: #1c1917; font-weight: 600;">${guestCount} Guests</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #6b7280;"><strong>Occasion:</strong></td>
              <td style="padding: 6px 0; color: #1c1917;">${occasion || "General Celebration"}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #6b7280;"><strong>Service Style:</strong></td>
              <td style="padding: 6px 0; color: #1c1917;">${serviceStyle || "Not specified"}</td>
            </tr>
            ${venueLocation ? `<tr><td style="padding: 6px 0; color: #6b7280;"><strong>Venue / Location:</strong></td><td style="padding: 6px 0; color: #1c1917;">${venueLocation}</td></tr>` : ""}
            ${budgetRange ? `<tr><td style="padding: 6px 0; color: #6b7280;"><strong>Budget Range:</strong></td><td style="padding: 6px 0; color: #1c1917;">${budgetRange}</td></tr>` : ""}
          </table>

          <!-- Menu Preferences -->
          <div style="margin-bottom: 24px;">
            <h2 style="font-size: 15px; font-weight: 700; color: #75371F; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 10px 0; border-bottom: 1px solid #f3f4f6; padding-bottom: 6px;">
              Menu Preferences of Interest
            </h2>
            <div style="line-height: 1.8;">
              ${dishesListHtml}
            </div>
          </div>

          <!-- Dietary Restrictions -->
          ${
            dietaryRestrictions
              ? `
            <div style="background-color: #FEF3C7; border-left: 4px solid #D97706; border-radius: 8px; padding: 14px 16px; margin-bottom: 20px;">
              <p style="margin: 0 0 4px 0; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #B45309;">
                Dietary Restrictions / Allergies
              </p>
              <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #92400E;">
                ${dietaryRestrictions}
              </p>
            </div>
          `
              : ""
          }

          <!-- Additional Notes / Vision -->
          <div style="background-color: #FDFBF7; border-left: 4px solid #CC4E00; border-radius: 8px; padding: 16px; margin-bottom: 28px;">
            <p style="margin: 0 0 6px 0; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #CC4E00;">
              Event Vision & Special Requests
            </p>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #44403c; white-space: pre-wrap;">
              ${notes?.trim() || "No additional notes provided."}
            </p>
          </div>

          <!-- Action Button -->
          <div style="text-align: center; margin-top: 24px;">
            <a href="mailto:${email}?subject=${encodeURIComponent(`Re: Catering Inquiry for ${eventDate} - Finesse Touch Catering`)}" style="display: inline-block; background-color: #CC4E00; color: #ffffff; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 700; letter-spacing: 0.03em; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              Reply Directly to Client (${name})
            </a>
          </div>

        </div>

        <!-- Footer -->
        <div style="background-color: #f5f5f4; padding: 16px; text-align: center; border-top: 1px solid #e7e5e4; font-size: 12px; color: #78716c;">
          ${siteConfig.name} • ${siteConfig.location} • Phone: ${siteConfig.phoneDisplay}
        </div>
      </div>
    `;

    const textContent = `
New Catering Inquiry for ${siteConfig.name}
--------------------------------------------------
Name: ${name}
Email: ${email}
Phone: ${phone}

Event Date: ${eventDate}
Guest Count: ${guestCount}
Occasion: ${occasion || "General"}
Service Style: ${serviceStyle || "Not specified"}
Venue / Location: ${venueLocation || "Not specified"}${budgetRange ? `\nBudget: ${budgetRange}` : ""}

Menu Interests: ${menuPreferences.length > 0 ? menuPreferences.join(", ") : "None specified"}
Dietary Restrictions: ${dietaryRestrictions || "None"}

Notes:
${notes || "None"}
--------------------------------------------------
Reply directly: mailto:${email}
    `.trim();

    // 1. Submit to Formspree
    const formspreePromise = submitToFormspree({
      name: name.trim(),
      email: email.trim(),
      phone: (phone || "").trim(),
      eventDate: eventDate.trim(),
      guestCount: guestCount.trim(),
      occasion,
      serviceStyle,
      venueLocation: venueLocation?.trim(),
      budgetRange,
      menuPreferences,
      dietaryRestrictions: dietaryRestrictions?.trim(),
      notes: notes?.trim(),
      subject: emailSubject,
    });

    // 2. Dispatch email via Nodemailer if SMTP credentials are configured
    const emailPromise = sendEmail({
      to: siteConfig.email,
      replyTo: email,
      subject: emailSubject,
      text: textContent,
      html: htmlContent,
    });

    await Promise.allSettled([formspreePromise, emailPromise]);

    return NextResponse.json({
      success: true,
      message: "Catering inquiry received successfully. Our team will review and follow up promptly.",
    });
  } catch (error: unknown) {
    console.error("[catering-inquiry] Error processing inquiry:", error);
    const message = error instanceof Error ? error.message : "Internal error occurred";
    return NextResponse.json(
      { error: "Failed to submit catering inquiry. Please try again or call us directly." },
      { status: 500 }
    );
  }
}
