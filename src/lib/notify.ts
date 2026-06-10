import "server-only";

import { env, isResendConfigured, isTwilioConfigured } from "@/lib/env";
import { formatSlotLabel } from "@/lib/slots";
import { site } from "@/lib/site";

export type BookingDetails = {
  name: string;
  phone: string;
  email?: string | null;
  service: string;
  slotDate: string; // YYYY-MM-DD
  slotTime: string; // HH:MM
  message?: string | null;
};

/** Human-friendly date, e.g. "Mon, 16 Jun 2026". */
function prettyDate(dateStr: string): string {
  return new Date(`${dateStr}T12:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ── Resend (email) ────────────────────────────────────────────────
async function sendEmail(to: string, subject: string, html: string): Promise<void> {
  if (!isResendConfigured) return;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.resend.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from: env.resend.from, to, subject, html }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
    }
  } catch (err) {
    console.error("Resend request failed", err);
  }
}

// ── Twilio (WhatsApp) ─────────────────────────────────────────────
async function sendWhatsApp(to: string, body: string): Promise<void> {
  if (!isTwilioConfigured) return;
  try {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${env.twilio.accountSid}/Messages.json`;
    const auth = Buffer.from(
      `${env.twilio.accountSid}:${env.twilio.authToken}`,
    ).toString("base64");
    const form = new URLSearchParams({
      From: env.twilio.whatsappFrom,
      To: to,
      Body: body,
    });
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });
    if (!res.ok) {
      console.error("Twilio error", res.status, await res.text());
    }
  } catch (err) {
    console.error("Twilio request failed", err);
  }
}

/**
 * Fire all notifications for a new booking: alert the clinic (email + WhatsApp)
 * and confirm to the patient (email + WhatsApp, when we have their contact).
 * Never throws — notification failures must not fail the booking itself.
 */
export async function notifyNewBooking(b: BookingDetails): Promise<void> {
  const when = `${prettyDate(b.slotDate)} at ${formatSlotLabel(b.slotTime)}`;

  // ── Clinic alert ──
  const clinicHtml = `
    <h2>New appointment request</h2>
    <p><strong>${escapeHtml(b.name)}</strong> requested an appointment.</p>
    <table cellpadding="6" style="border-collapse:collapse">
      <tr><td><strong>When</strong></td><td>${when}</td></tr>
      <tr><td><strong>Service</strong></td><td>${escapeHtml(b.service)}</td></tr>
      <tr><td><strong>Phone</strong></td><td>${escapeHtml(b.phone)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${escapeHtml(b.email || "—")}</td></tr>
      <tr><td><strong>Message</strong></td><td>${escapeHtml(b.message || "—")}</td></tr>
    </table>
    <p>Open the admin dashboard to confirm or reschedule.</p>
  `;
  const clinicSms =
    `🦷 New booking: ${b.name} — ${b.service}\n${when}\n📞 ${b.phone}` +
    (b.message ? `\n📝 ${b.message}` : "");

  // ── Patient confirmation ──
  const patientHtml = `
    <h2>We've received your request, ${escapeHtml(b.name.split(" ")[0])}!</h2>
    <p>Thank you for choosing ${escapeHtml(site.name)}. Here are your details:</p>
    <table cellpadding="6" style="border-collapse:collapse">
      <tr><td><strong>When</strong></td><td>${when}</td></tr>
      <tr><td><strong>Service</strong></td><td>${escapeHtml(b.service)}</td></tr>
    </table>
    <p>Our front desk will call you shortly to confirm. For anything urgent,
    call us at ${escapeHtml(site.phoneDisplay)}.</p>
    <p>${escapeHtml(site.address)}</p>
  `;
  const patientSms =
    `Hi ${b.name.split(" ")[0]}, thanks for booking with ${site.name}! ` +
    `We've received your request for ${b.service} on ${when}. ` +
    `Our team will call you shortly to confirm. — ${site.phoneDisplay}`;

  const tasks: Promise<void>[] = [];

  // Clinic
  if (env.resend.clinicEmail) {
    tasks.push(
      sendEmail(env.resend.clinicEmail, `New booking — ${b.name} (${when})`, clinicHtml),
    );
  }
  tasks.push(sendWhatsApp(env.twilio.clinicWhatsappTo, clinicSms));

  // Patient
  if (b.email) {
    tasks.push(
      sendEmail(b.email, `Your appointment request — ${site.name}`, patientHtml),
    );
  }
  if (b.phone) {
    tasks.push(sendWhatsApp(toWhatsApp(b.phone), patientSms));
  }

  await Promise.allSettled(tasks);
}

/**
 * Notify patient when admin changes appointment status.
 * Only fires for confirmed and cancelled — pending/completed are silent.
 */
export async function notifyStatusUpdate(b: BookingDetails & { status: string }): Promise<void> {
  const when = `${prettyDate(b.slotDate)} at ${formatSlotLabel(b.slotTime)}`;
  const firstName = b.name.split(" ")[0];

  let whatsappMsg: string | null = null;
  let emailSubject: string | null = null;
  let emailHtml: string | null = null;

  if (b.status === "confirmed") {
    whatsappMsg =
      `✅ Hi ${firstName}, your appointment at ${site.name} is *confirmed*!\n\n` +
      `📅 ${when}\n💆 ${b.service}\n\n` +
      `We look forward to seeing you. For any changes call ${site.phoneDisplay}.`;
    emailSubject = `Appointment confirmed — ${site.name}`;
    emailHtml = `
      <h2>Your appointment is confirmed, ${escapeHtml(firstName)}!</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        <tr><td><strong>When</strong></td><td>${when}</td></tr>
        <tr><td><strong>Service</strong></td><td>${escapeHtml(b.service)}</td></tr>
      </table>
      <p>We look forward to seeing you at ${escapeHtml(site.address)}.</p>
      <p>Need to reschedule? Call ${escapeHtml(site.phoneDisplay)}.</p>
    `;
  } else if (b.status === "cancelled") {
    whatsappMsg =
      `Hi ${firstName}, your appointment at ${site.name} for *${b.service}* on ${when} has been *cancelled*.\n\n` +
      `To rebook please call ${site.phoneDisplay}.`;
    emailSubject = `Appointment cancelled — ${site.name}`;
    emailHtml = `
      <h2>Your appointment has been cancelled</h2>
      <p>Hi ${escapeHtml(firstName)}, your appointment for <strong>${escapeHtml(b.service)}</strong> on ${when} has been cancelled.</p>
      <p>To rebook, call us at ${escapeHtml(site.phoneDisplay)} or visit our website.</p>
    `;
  } else {
    return; // pending / completed — no patient notification
  }

  const tasks: Promise<void>[] = [];
  if (b.phone && whatsappMsg) tasks.push(sendWhatsApp(toWhatsApp(b.phone), whatsappMsg));
  if (b.email && emailSubject && emailHtml) tasks.push(sendEmail(b.email, emailSubject, emailHtml));
  await Promise.allSettled(tasks);
}

/** Normalise a phone number to Twilio's `whatsapp:+E164` form (best effort). */
function toWhatsApp(phone: string): string {
  const trimmed = phone.trim();
  if (trimmed.startsWith("whatsapp:")) return trimmed;
  let digits = trimmed.replace(/[^\d+]/g, "");
  if (!digits.startsWith("+")) {
    // Assume Indian numbers when no country code is given.
    digits = digits.length === 10 ? `+91${digits}` : `+${digits}`;
  }
  return `whatsapp:${digits}`;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
