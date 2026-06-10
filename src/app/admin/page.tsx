import Link from "next/link";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseServerConfigured, isAdminConfigured } from "@/lib/env";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";
import { site } from "@/lib/site";
import {
  type Appointment,
  type AppointmentStatus,
  STATUS_OPTIONS,
  STATUS_LABEL,
  formatDate,
} from "@/lib/appointments";
import { formatSlotLabel, clinicToday } from "@/lib/slots";
import { StatusControl } from "@/components/admin/StatusControl";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";
import { ShieldIcon, PhoneIcon, MailIcon } from "@/components/Icons";

export const dynamic = "force-dynamic";

export const metadata = { title: "Admin · Bookings" };

type SearchParams = Promise<{ status?: string }>;

export default async function AdminPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  // Defence in depth — proxy already gates this, but re-check here.
  const store = await cookies();
  const authed = await verifyAdminToken(store.get(ADMIN_COOKIE)?.value);
  if (!authed) redirect("/admin/login?next=/admin");

  if (!isAdminConfigured || !isSupabaseServerConfigured) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-20 text-center">
        <h1 className="font-heading text-2xl font-semibold text-brand-900">
          Admin isn&apos;t fully configured
        </h1>
        <p className="mt-3 text-ink-soft">
          Set the Supabase service-role key and admin variables in your
          environment, then reload. See SETUP.md.
        </p>
      </main>
    );
  }

  const { status } = await searchParams;
  const filter = (STATUS_OPTIONS as string[]).includes(status ?? "")
    ? (status as AppointmentStatus)
    : null;

  const supabase = createAdminClient();
  let query = supabase
    .from("appointments")
    .select("*")
    .order("slot_date", { ascending: false })
    .order("slot_time", { ascending: false });
  if (filter) query = query.eq("status", filter);

  const { data } = await query;
  const appointments = (data ?? []) as Appointment[];

  // Quick counts for the header.
  const { data: allForCounts } = await supabase
    .from("appointments")
    .select("status, slot_date");
  const counts = { total: 0, pending: 0, today: 0 };
  const today = clinicToday();
  for (const row of allForCounts ?? []) {
    counts.total += 1;
    if (row.status === "pending") counts.pending += 1;
    if (row.slot_date === today && row.status !== "cancelled") counts.today += 1;
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-heading text-brand-900">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-700 text-white">
            <ShieldIcon className="h-5 w-5" />
          </span>
          <span className="text-lg font-semibold">{site.name} · Admin</span>
        </Link>
        <AdminLogoutButton />
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
        <Stat label="Total bookings" value={counts.total} />
        <Stat label="Pending" value={counts.pending} />
        <Stat label="Today" value={counts.today} />
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        <FilterLink label="All" href="/admin" active={!filter} />
        {STATUS_OPTIONS.map((s) => (
          <FilterLink
            key={s}
            label={STATUS_LABEL[s]}
            href={`/admin?status=${s}`}
            active={filter === s}
          />
        ))}
      </div>

      {/* List */}
      {appointments.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-brand-100 bg-white p-10 text-center text-ink-soft">
          No bookings{filter ? ` with status “${STATUS_LABEL[filter]}”` : ""} yet.
        </p>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-soft">
          <ul className="divide-y divide-brand-50">
            {appointments.map((a) => (
              <li key={a.id} className="flex flex-wrap items-center gap-4 p-4 sm:p-5">
                <div className="min-w-[8rem]">
                  <p className="font-heading text-base font-semibold text-brand-900">
                    {formatDate(a.slot_date)}
                  </p>
                  <p className="text-sm text-ink-soft">{formatSlotLabel(a.slot_time)}</p>
                </div>

                <div className="min-w-[10rem] flex-1">
                  <p className="font-medium text-brand-900">{a.name}</p>
                  <p className="text-sm text-ink-soft">{a.service}</p>
                  {a.message && (
                    <p className="mt-1 text-sm text-ink-soft/80">“{a.message}”</p>
                  )}
                </div>

                <div className="space-y-1 text-sm">
                  <a
                    href={`tel:${a.phone}`}
                    className="flex items-center gap-1.5 text-brand-800 hover:underline"
                  >
                    <PhoneIcon className="h-4 w-4" />
                    {a.phone}
                  </a>
                  {a.email && (
                    <a
                      href={`mailto:${a.email}`}
                      className="flex items-center gap-1.5 text-brand-800 hover:underline"
                    >
                      <MailIcon className="h-4 w-4" />
                      {a.email}
                    </a>
                  )}
                </div>

                <StatusControl id={a.id} status={a.status} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-4 text-center shadow-soft sm:p-5">
      <p className="font-heading text-2xl font-semibold text-brand-900 sm:text-3xl">
        {value}
      </p>
      <p className="mt-1 text-xs text-ink-soft sm:text-sm">{label}</p>
    </div>
  );
}

function FilterLink({
  label,
  href,
  active,
}: {
  label: string;
  href: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "bg-brand-700 text-white"
          : "border border-brand-200 text-brand-800 hover:bg-brand-50"
      }`}
    >
      {label}
    </Link>
  );
}
