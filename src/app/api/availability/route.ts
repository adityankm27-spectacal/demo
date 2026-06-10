import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseServerConfigured } from "@/lib/env";
import {
  generateSlotsForDate,
  isClosedDay,
  isValidDateStr,
  formatSlotLabel,
} from "@/lib/slots";

export const dynamic = "force-dynamic";

/**
 * GET /api/availability?date=YYYY-MM-DD
 * Returns the bookable slots for a date with each marked available/taken.
 */
export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date") ?? "";

  if (!isValidDateStr(date)) {
    return NextResponse.json({ error: "Invalid or missing date." }, { status: 400 });
  }

  const allSlots = generateSlotsForDate(date);
  const closed = isClosedDay(date);

  // Without a configured DB we can't know what's taken — show all as open so
  // the picker still works; the booking POST guards the real write.
  let taken = new Set<string>();
  if (isSupabaseServerConfigured && allSlots.length > 0) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("appointments")
      .select("slot_time")
      .eq("slot_date", date)
      .neq("status", "cancelled");
    if (!error && data) {
      taken = new Set(data.map((r) => r.slot_time));
    }
  }

  const slots = allSlots.map((time) => ({
    time,
    label: formatSlotLabel(time),
    available: !taken.has(time),
  }));

  return NextResponse.json({ date, closed, slots });
}
