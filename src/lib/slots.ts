/**
 * Appointment time-slot logic.
 *
 * Slots are 30 minutes, single-booking (one patient per slot). The schedule
 * mirrors the clinic's opening hours in src/lib/site.ts. All "today / now"
 * comparisons are done in the clinic's timezone (IST) so they're correct even
 * when the server runs in UTC (e.g. Vercel).
 */

export const SLOT_MINUTES = 30;
export const CLINIC_TZ = "Asia/Kolkata";

/** How far ahead patients may book. */
export const BOOKING_WINDOW_DAYS = 60;

/** Minutes of lead time required before the next bookable slot today. */
const MIN_LEAD_MINUTES = 60;

type DaySchedule = { open: number; close: number } | null; // minutes from midnight

// 0 = Sunday … 6 = Saturday
const SCHEDULE: Record<number, DaySchedule> = {
  0: null, // Sunday — "by appointment" only, no online slots
  1: { open: 10 * 60, close: 20 * 60 + 30 }, // Mon
  2: { open: 10 * 60, close: 20 * 60 + 30 }, // Tue
  3: { open: 10 * 60, close: 20 * 60 + 30 }, // Wed
  4: { open: 10 * 60, close: 20 * 60 + 30 }, // Thu
  5: { open: 10 * 60, close: 20 * 60 + 30 }, // Fri
  6: { open: 10 * 60, close: 18 * 60 }, // Sat
};

/** "HH:MM" (24h) for a given minutes-from-midnight value. */
function toHHMM(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Parse "HH:MM" → minutes from midnight, or null if malformed. */
export function parseHHMM(time: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(time);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

/** Display label, e.g. "10:00" → "10:00 AM". */
export function formatSlotLabel(time: string): string {
  const mins = parseHHMM(time);
  if (mins === null) return time;
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const period = h24 < 12 ? "AM" : "PM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

/** Parts of "now" in the clinic timezone. */
function nowInClinicTz(): { dateStr: string; minutes: number } {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: CLINIC_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  const dateStr = `${get("year")}-${get("month")}-${get("day")}`;
  // "24" can appear at midnight in some environments; normalise to 0.
  const hour = get("hour") === "24" ? 0 : Number(get("hour"));
  return { dateStr, minutes: hour * 60 + Number(get("minute")) };
}

/** Weekday (0–6) for a "YYYY-MM-DD" date, computed at noon UTC to avoid TZ drift. */
function weekdayOf(dateStr: string): number {
  return new Date(`${dateStr}T12:00:00Z`).getUTCDay();
}

/** Is this a valid "YYYY-MM-DD" calendar date string? */
export function isValidDateStr(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const d = new Date(`${dateStr}T12:00:00Z`);
  return !Number.isNaN(d.getTime());
}

/** Today's date string in the clinic timezone ("YYYY-MM-DD"). */
export function clinicToday(): string {
  return nowInClinicTz().dateStr;
}

/** The latest date patients may book (inclusive), as "YYYY-MM-DD". */
export function bookingWindowEnd(): string {
  const today = new Date(`${clinicToday()}T12:00:00Z`);
  today.setUTCDate(today.getUTCDate() + BOOKING_WINDOW_DAYS);
  return today.toISOString().slice(0, 10);
}

/**
 * All slot start times the clinic theoretically offers on a date,
 * before removing already-booked ones. Empty for closed days (Sundays),
 * past dates, and dates beyond the booking window. For today, slots that
 * have already passed (or are within the lead-time buffer) are excluded.
 */
export function generateSlotsForDate(dateStr: string): string[] {
  if (!isValidDateStr(dateStr)) return [];

  const today = clinicToday();
  if (dateStr < today) return [];
  if (dateStr > bookingWindowEnd()) return [];

  const schedule = SCHEDULE[weekdayOf(dateStr)];
  if (!schedule) return [];

  const isToday = dateStr === today;
  const earliest = isToday
    ? nowInClinicTz().minutes + MIN_LEAD_MINUTES
    : -Infinity;

  const slots: string[] = [];
  for (let t = schedule.open; t + SLOT_MINUTES <= schedule.close; t += SLOT_MINUTES) {
    if (t >= earliest) slots.push(toHHMM(t));
  }
  return slots;
}

/** True if `time` is a real slot the clinic offers on `dateStr`. */
export function isBookableSlot(dateStr: string, time: string): boolean {
  return generateSlotsForDate(dateStr).includes(time);
}

/** Is the clinic closed for online booking on this date (i.e. a Sunday)? */
export function isClosedDay(dateStr: string): boolean {
  return isValidDateStr(dateStr) && SCHEDULE[weekdayOf(dateStr)] === null;
}
