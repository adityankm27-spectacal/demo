/**
 * Central, typed access to environment variables.
 *
 * Every external integration (Supabase, Resend, Twilio, admin) can be
 * individually unconfigured — the app still boots and the relevant feature
 * degrades gracefully with a clear message. This is what lets you ship the
 * code first and add the keys later (see SETUP.md).
 */

function s(v: string | undefined): string {
  return v?.trim() ?? "";
}

export const env = {
  siteUrl: s(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000",

  supabase: {
    url: s(process.env.NEXT_PUBLIC_SUPABASE_URL),
    anonKey: s(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    serviceRoleKey: s(process.env.SUPABASE_SERVICE_ROLE_KEY),
  },

  resend: {
    apiKey: s(process.env.RESEND_API_KEY),
    from: s(process.env.RESEND_FROM) || "Nerul Smile Studio <onboarding@resend.dev>",
    clinicEmail: s(process.env.CLINIC_EMAIL),
  },

  twilio: {
    accountSid: s(process.env.TWILIO_ACCOUNT_SID),
    authToken: s(process.env.TWILIO_AUTH_TOKEN),
    whatsappFrom: s(process.env.TWILIO_WHATSAPP_FROM),
    clinicWhatsappTo: s(process.env.CLINIC_WHATSAPP_TO),
  },

  admin: {
    password: s(process.env.ADMIN_PASSWORD),
    sessionSecret: s(process.env.ADMIN_SESSION_SECRET),
  },
};

/** Public Supabase config is enough to use the database + auth from the browser. */
export const isSupabaseConfigured =
  Boolean(env.supabase.url) && Boolean(env.supabase.anonKey);

/** Server routes need the service-role key to write bookings / run the admin dashboard. */
export const isSupabaseServerConfigured =
  isSupabaseConfigured && Boolean(env.supabase.serviceRoleKey);

export const isResendConfigured =
  Boolean(env.resend.apiKey) && Boolean(env.resend.clinicEmail);

export const isTwilioConfigured =
  Boolean(env.twilio.accountSid) &&
  Boolean(env.twilio.authToken) &&
  Boolean(env.twilio.whatsappFrom) &&
  Boolean(env.twilio.clinicWhatsappTo);

export const isAdminConfigured =
  Boolean(env.admin.password) && Boolean(env.admin.sessionSecret);
