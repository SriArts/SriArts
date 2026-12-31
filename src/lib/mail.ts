// Tiny email helper using the Resend REST API (no SDK needed).
// If RESEND_API_KEY is not set, nothing is sent and the caller is told so.

import { DEFAULT_CONTACT } from "@/lib/products";
import { readStored, settingsOf } from "@/lib/shop-server";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Where order alerts and enquiries go: the admin setting, then NOTIFY_EMAIL, then the contact email. */
export async function alertAddress(): Promise<string> {
  try {
    const stored = await readStored();
    return stored.notifyEmail || process.env.NOTIFY_EMAIL || settingsOf(stored).email;
  } catch (err) {
    // An order alert must still go out when the settings cannot be read.
    console.error("Could not read the alert address", err);
    return process.env.NOTIFY_EMAIL || DEFAULT_CONTACT.email;
  }
}

export async function sendMail(opts: {
  subject: string;
  html: string;
  replyTo?: string;
  /** Defaults to the address for order alerts. */
  to?: string;
  /** Sending again with the same key within 24 hours does not send a second email. */
  key?: string;
}): Promise<{ sent: boolean; reason?: "not-set-up" | "failed" }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = opts.to ?? (await alertAddress());
  if (!apiKey || !to) return { sent: false, reason: "not-set-up" };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        ...(opts.key ? { "Idempotency-Key": opts.key } : {}),
      },
      body: JSON.stringify({
        from: process.env.MAIL_FROM ?? "SriArts <onboarding@resend.dev>",
        to: [to],
        subject: opts.subject,
        html: opts.html,
        ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      }),
    });
    if (res.ok) return { sent: true };
    console.error("Email was not sent", res.status, (await res.text()).slice(0, 300));
  } catch (err) {
    console.error("Email was not sent", err);
  }
  return { sent: false, reason: "failed" };
}
