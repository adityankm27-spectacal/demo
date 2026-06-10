import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { site } from "@/lib/site";
import {
  type Appointment,
  STATUS_BADGE,
  STATUS_LABEL,
  formatDate,
} from "@/lib/appointments";
import { formatSlotLabel } from "@/lib/slots";
import { SignOutButton } from "@/components/SignOutButton";
import { ToothIcon, CalendarIcon } from "@/components/Icons";

export const dynamic = "force-dynamic";

export const metadata = { title: "My appointments" };

export default async function AccountPage() {
  if (!isSupabaseConfigured) redirect("/login");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/account");

  const { data } = await supabase
    .from("appointments")
    .select("*")
    .eq("user_id", user.id)
    .order("slot_date", { ascending: false })
    .order("slot_time", { ascending: false });

  const appointments = (data ?? []) as Appointment[];

  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-heading text-brand-900">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">
            <ToothIcon className="h-5 w-5" />
          </span>
          <span className="text-lg font-semibold">{site.name}</span>
        </Link>
        <SignOutButton />
      </div>

      <div className="mt-10">
        <h1 className="font-heading text-3xl font-semibold text-brand-900">
          My appointments
        </h1>
        <p className="mt-2 text-ink-soft">
          Signed in as <span className="font-medium text-brand-900">{user.email}</span>
        </p>
      </div>

      {appointments.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-brand-100 bg-white p-10 text-center shadow-soft">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand-700">
            <CalendarIcon className="h-7 w-7" />
          </span>
          <h2 className="mt-5 font-heading text-xl font-semibold text-brand-900">
            No appointments yet
          </h2>
          <p className="mt-2 text-ink-soft">
            Book your first visit and it&apos;ll show up here.
          </p>
          <Link
            href="/#book"
            className="mt-6 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-accent-600 px-6 py-3 font-medium text-white transition-colors hover:bg-accent-700"
          >
            <CalendarIcon className="h-5 w-5" />
            Book an appointment
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {appointments.map((a) => (
            <li
              key={a.id}
              className="rounded-2xl border border-brand-100 bg-white p-5 shadow-soft"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-heading text-lg font-semibold text-brand-900">
                    {a.service}
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    {formatDate(a.slot_date)} · {formatSlotLabel(a.slot_time)}
                  </p>
                  {a.message && (
                    <p className="mt-2 text-sm text-ink-soft">“{a.message}”</p>
                  )}
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_BADGE[a.status]}`}
                >
                  {STATUS_LABEL[a.status]}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-10 text-center text-sm text-ink-soft">
        <Link href="/" className="underline-offset-4 hover:underline">
          ← Back to home
        </Link>
      </p>
    </main>
  );
}
