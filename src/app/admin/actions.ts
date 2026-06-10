"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";
import { STATUS_OPTIONS, type AppointmentStatus } from "@/lib/appointments";

/**
 * Update an appointment's status. Server Actions are publicly invocable POST
 * endpoints, so we re-verify the admin session cookie here — never trust the
 * caller just because the page is gated.
 */
export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
): Promise<{ ok: boolean; error?: string }> {
  const store = await cookies();
  const authed = await verifyAdminToken(store.get(ADMIN_COOKIE)?.value);
  if (!authed) return { ok: false, error: "Unauthorized" };
  if (!STATUS_OPTIONS.includes(status)) return { ok: false, error: "Invalid status" };

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("appointments")
    .update({ status })
    .eq("id", id);

  if (error) {
    console.error("Status update failed", error);
    return { ok: false, error: "Update failed" };
  }

  revalidatePath("/admin");
  return { ok: true };
}
