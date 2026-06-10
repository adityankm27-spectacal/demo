/**
 * Central, typed access to environment variables.
 *
 * Every external integration (Supabase, Resend, Twilio, admin) can be
 * individually unconfigured — the app still boots and the relevant feature
 * degrades gracefully with a clear message. This is what lets you ship the
 * code first and add the keys later (see SETUP.md).
 */

function read(name: string): string {
  return process.env[name]?.trim() ?? "";
}

export const env = {
  siteUrl: read("NEXT_PUBLIC_SITE_URL") || "http://localhost:3000",

  supabase: {
    url: read("NEXT_PUBLIC_SUPABASE_URL"),
    anonKey: read("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
    serviceRoleKey: read("SUPABASE_SERVICE_ROLE_KEY"),
  },

  resend: {
    apiKey: read("RESEND_API_KEY"),
    from: read("RESEND_FROM") || "Nerul Smile Studio <onboarding@resend.dev>",
    clinicEmail: read("CLINIC_EMAIL"),
  },

  twilio: {
    accountSid: read("TWILIO_ACCOUNT_SID"),
    authToken: read("TWILIO_AUTH_TOKEN"),
    whatsappFrom: read("TWILIO_WHATSAPP_FROM"),
    clinicWhatsappTo: read("CLINIC_WHATSAPP_TO"),
  },

  admin: {
    password: read("ADMIN_PASSWORD"),
    sessionSecret: read("ADMIN_SESSION_SECRET"),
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
