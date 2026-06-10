import "server-only";

import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

/**
 * Service-role Supabase client. BYPASSES Row Level Security.
 * SERVER-ONLY — never import this into a Client Component.
 *
 * Used by the booking API and admin dashboard so that writes are validated
 * on the server (slot availability, status changes) rather than trusted from
 * the browser.
 */
export function createAdminClient() {
  return createClient(env.supabase.url, env.supabase.serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
