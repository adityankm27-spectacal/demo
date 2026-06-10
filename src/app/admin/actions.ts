"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";
import { STATUS_OPTIONS, type AppointmentStatus } from "@/lib/appointments";
import { notifyStatusUpdate } from "@/lib/notify";

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
): Promise<{ ok: boolean; error?: string }> {
  const store = await cookies();
  const authed = await verifyAdminToken(store.get(ADMIN_COOKIE)?.value);
  if (!authed) return { ok: false, error: "Unauthorized" };
  if (!STATUS_OPTIONS.includes(status)) return { ok: false, error: "Invalid status" };

  const supabase = createAdminClient();

  // Fetch the row so we have patient contact details for the notification.
  const { data: appt, error: fetchError } = await supabase
    .from("appointments")
    .select("name, phone, email, service, slot_date, slot_time, status")
    .eq("id", id)
    .single();

  if (fetchError || !appt) {
    console.error("Fetch before update failed", fetchError);
    return { ok: false, error: "Appointment not found" };
  }

  // Skip if status hasn't changed.
  if (appt.status === status) return { ok: true };

  const { error } = await supabase
    .from("appointments")
    .update({ status })
    .eq("id", id);

  if (error) {
    console.error("Status update failed", error);
    return { ok: false, error: "Update failed" };
  }

  // Notify patient in the background — never block the admin UI.
  notifyStatusUpdate({
    name: appt.name,
    phone: appt.phone,
    email: appt.email,
    service: appt.service,
    slotDate: appt.slot_date,
    slotTime: appt.slot_time,
    status,
  }).catch((err) => console.error("notifyStatusUpdate failed", err));

  revalidatePath("/admin");
  return { ok: true };
}
