-- ════════════════════════════════════════════════════════════════
-- Nerul Smile Studio — database schema
-- Run this in the Supabase SQL editor (Dashboard → SQL → New query).
-- Safe to re-run: uses IF NOT EXISTS / CREATE OR REPLACE throughout.
-- ════════════════════════════════════════════════════════════════

-- ── Appointment status enum ─────────────────────────────────────
do $$
begin
  if not exists (select 1 from pg_type where typname = 'appointment_status') then
    create type appointment_status as enum ('pending', 'confirmed', 'completed', 'cancelled');
  end if;
end$$;

-- ── Appointments table ──────────────────────────────────────────
create table if not exists public.appointments (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  -- patient details
  name         text not null,
  phone        text not null,
  email        text,
  service      text not null,
  message      text,
  -- chosen slot
  slot_date    date not null,
  slot_time    text not null,            -- "HH:MM" 24h, start of the 30-min slot
  -- workflow
  status       appointment_status not null default 'pending',
  -- link to a patient account when the booker is signed in (nullable for guests)
  user_id      uuid references auth.users(id) on delete set null
);

-- One active booking per slot (cancelled slots free up again).
-- Partial unique index ignores cancelled rows.
create unique index if not exists appointments_slot_unique
  on public.appointments (slot_date, slot_time)
  where status <> 'cancelled';

-- Helpful lookup indexes
create index if not exists appointments_slot_date_idx on public.appointments (slot_date);
create index if not exists appointments_user_idx      on public.appointments (user_id);
create index if not exists appointments_created_idx   on public.appointments (created_at desc);

-- ── Row Level Security ──────────────────────────────────────────
-- The service-role key (used by our server routes) BYPASSES RLS, so the
-- booking API and admin dashboard always work. These policies only govern
-- direct access with the public anon key / a signed-in patient.
alter table public.appointments enable row level security;

-- Signed-in patients can read their own appointments.
drop policy if exists "patients read own appointments" on public.appointments;
create policy "patients read own appointments"
  on public.appointments for select
  to authenticated
  using (auth.uid() = user_id);

-- No public INSERT/UPDATE/DELETE policies: all writes go through our
-- server routes using the service-role key. This prevents tampering
-- (e.g. someone setting another person's slot) from the browser.
