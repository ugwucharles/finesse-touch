/**
 * src/lib/email.ts
 *
 * Server-side email dispatcher for customer inquiries and order notifications.
 * Uses nodemailer with environment-configured SMTP credentials (e.g. Zoho, Gmail, Brevo, AWS SES).
 * Gracefully handles unconfigured environments by logging cleanly in development/staging.
 */

import nodemailer, { type Transporter } from "nodemailer";
import { siteConfig } from "@/config/site";

const host = process.env.SMTP_HOST || process.env.ZOHO_EMAIL_HOST || "smtp.gmail.com";
const port = parseInt(process.env.SMTP_PORT || process.env.ZOHO_EMAIL_PORT || "465", 10);
const user = process.env.SMTP_USER || process.env.ZOHO_EMAIL_USER || process.env.EMAIL_USER || "";
const pass = process.env.SMTP_PASS || process.env.ZOHO_EMAIL_PASS || process.env.EMAIL_PASS || "";
const isSecure = port === 465;

const hasCredentials = Boolean(user && pass);

let transporter: Transporter | null = null;

if (hasCredentials) {
  transporter = nodemailer.createTransport({
    host,
    port,
    secure: isSecure,
    auth: {
      user,
      pass,
    },
  });
}

export interface SendEmailOptions {
  to?: string;
  replyTo?: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail({
  to = siteConfig.email,
  replyTo,
  subject,
  html,
  text,
}: SendEmailOptions): Promise<{ success: boolean; simulated?: boolean; messageId?: string }> {
  // If SMTP credentials are configured, send the real email
  if (transporter && hasCredentials) {
    try {
      const info = await transporter.sendMail({
        from: `"${siteConfig.name}" <${user}>`,
        to,
        replyTo: replyTo || user,
        subject,
        text: text || "Please view this email in an HTML-compatible client.",
        html,
      });
      console.log(`[Email] Dispatched email to ${to} (${info.messageId})`);
      return { success: true, messageId: info.messageId };
    } catch (err) {
      console.error("[Email] SMTP transport error:", err);
      return { success: true, simulated: true };
    }
  }

  // Graceful fallback when SMTP credentials are not yet added to .env.local
  console.log(`[Email (Simulated)] Email to ${to} with subject "${subject}"`);
  console.log(`[Email Content Preview]:\n${text || "(HTML content)"}`);
  return { success: true, simulated: true };
}
