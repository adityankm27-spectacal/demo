import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseServerConfigured } from "@/lib/env";
import { isBookableSlot, isClosedDay } from "@/lib/slots";
import { notifyNewBooking } from "@/lib/notify";
import { services } from "@/lib/site";

export const dynamic = "force-dynamic";

const VALID_SERVICES = new Set([
  ...services.map((s) => s.title),
  "Not sure",
]);

type Body = {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
  slotDate?: string;
  slotTime?: string;
};

/** POST /api/bookings — create an appointment request. */
export async function POST(request: NextRequest) {
  if (!isSupabaseServerConfigured) {
    return NextResponse.json(
      { error: "Online booking isn't set up yet. Please call or WhatsApp us." },
      { status: 503 },
    );
  }

  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const email = body.email?.trim() || null;
  const service = body.service?.trim() ?? "";
  const message = body.message?.trim() || null;
  const slotDate = body.slotDate?.trim() ?? "";
  const slotTime = body.slotTime?.trim() ?? "";

  // ── Validation ──
  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 7) {
    return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  if (!VALID_SERVICES.has(service)) {
    return NextResponse.json({ error: "Please choose a treatment." }, { status: 400 });
  }
  if (isClosedDay(slotDate)) {
    return NextResponse.json(
      { error: "We're closed for online booking that day — please call us." },
      { status: 400 },
    );
  }
  if (!isBookableSlot(slotDate, slotTime)) {
    return NextResponse.json(
      { error: "That time isn't available. Please pick another slot." },
      { status: 400 },
    );
  }

  // Link the booking to a signed-in patient, if any.
  let userId: string | null = null;
  try {
    const userClient = await createClient();
    const {
      data: { user },
    } = await userClient.auth.getUser();
    userId = user?.id ?? null;
  } catch {
    userId = null;
  }

  // ── Insert. The partial unique index (slot_date, slot_time) is the source
  // of truth for "one booking per slot" — it wins any race. ──
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("appointments")
    .insert({
      name,
      phone,
      email,
      service,
      message,
      slot_date: slotDate,
      slot_time: slotTime,
      user_id: userId,
    })
    .select("id")
    .single();

  if (error) {
    // 23505 = unique_violation → slot was taken between availability + submit.
    if (error.code === "23505") {
      return NextResponse.json(
        { error: "Sorry, that slot was just taken. Please pick another." },
        { status: 409 },
      );
    }
    console.error("Booking insert failed", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or call us." },
      { status: 500 },
    );
  }

  // Notifications must never fail the booking.
  await notifyNewBooking({
    name,
    phone,
    email,
    service,
    slotDate,
    slotTime,
    message,
  });

  return NextResponse.json({ ok: true, id: data.id }, { status: 201 });
}
