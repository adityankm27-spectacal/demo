# Backend setup guide

This site ships with a full booking backend: online appointments, a slot-based
availability calendar, patient accounts (magic-link sign-in), an admin
dashboard, and email + WhatsApp notifications.

Everything is **driven by environment variables and degrades gracefully** — the
site runs fine before you add any keys; each feature switches on as you fill in
its variables. Work through the sections below in order.

> Copy `.env.example` to `.env.local` and fill values as you go:
> ```bash
> cp .env.example .env.local
> ```
> Restart `npm run dev` after editing `.env.local`.

---

## 1. Supabase — database + patient accounts (required for booking)

1. Create a free project at <https://supabase.com>.
2. **Run the schema:** open **SQL Editor → New query**, paste the contents of
   [`supabase/migration.sql`](supabase/migration.sql), and run it. This creates
   the `appointments` table, the one-booking-per-slot unique index, and Row
   Level Security policies.
3. **Get your keys:** **Project Settings → API** and copy:
   - `Project URL`            → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` key      → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` secret    → `SUPABASE_SERVICE_ROLE_KEY` *(server-only, never expose)*
4. **Configure auth redirects** (for patient magic links):
   **Authentication → URL Configuration**:
   - **Site URL:** `http://localhost:3000` (dev) / `https://yourdomain.com` (prod)
   - **Redirect URLs:** add both
     `http://localhost:3000/auth/callback` and
     `https://yourdomain.com/auth/callback`

Once these are set, online booking and the slot calendar work, and patients can
sign in at `/login` to see their appointments at `/account`.

---

## 2. Resend — email notifications (optional but recommended)

1. Sign up at <https://resend.com> and create an **API key** → `RESEND_API_KEY`.
2. Set `CLINIC_EMAIL` to the inbox that should receive new-booking alerts.
3. `RESEND_FROM` is the sender. Until you verify your own domain you can use the
   default `onboarding@resend.dev`. To send from `care@nerulsmilestudio.in`,
   verify the domain under **Domains** and set
   `RESEND_FROM="Nerul Smile Studio <care@nerulsmilestudio.in>"`.

When configured, the clinic gets an email per booking and patients who provide
an email get a confirmation.

---

## 3. Twilio — WhatsApp notifications (optional)

1. Create an account at <https://twilio.com> and copy from the console:
   - `Account SID` → `TWILIO_ACCOUNT_SID`
   - `Auth Token`  → `TWILIO_AUTH_TOKEN`
2. Enable a WhatsApp sender:
   - **Quick start / testing:** use the
     [WhatsApp Sandbox](https://console.twilio.com/us1/develop/sms/whatsapp/sandbox).
     Set `TWILIO_WHATSAPP_FROM=whatsapp:+14155238886` and have each recipient
     join the sandbox once. Sandbox can only message numbers that have joined.
   - **Production:** register a WhatsApp sender number and use it here.
3. Set `CLINIC_WHATSAPP_TO` to the clinic's WhatsApp number in
   `whatsapp:+91...` form.

When configured, the clinic gets an instant WhatsApp alert and the patient gets
a WhatsApp confirmation (Indian numbers without a country code are assumed +91).

---

## 4. Admin dashboard (required to use `/admin`)

1. `ADMIN_PASSWORD` — the shared password staff type at `/admin/login`.
2. `ADMIN_SESSION_SECRET` — a random string used to sign the admin session
   cookie. Generate one with:
   ```bash
   openssl rand -hex 32
   ```

Visit `/admin/login`, enter the password, and you'll see all bookings with live
status controls (Pending → Confirmed → Completed / Cancelled) and quick stats.

---

## 5. Deploy to Vercel

1. Push to GitHub (already connected) and import the repo at
   <https://vercel.com/new>.
2. **Project → Settings → Environment Variables:** add every variable from your
   `.env.local`. Set `NEXT_PUBLIC_SITE_URL` to your production URL.
3. In Supabase, add your production `…/auth/callback` URL to the redirect list
   (step 1.4).
4. Deploy. Every `git push` auto-deploys.

---

## How it fits together

| Area | Files |
|------|-------|
| Env + feature flags | `src/lib/env.ts` |
| Supabase clients | `src/lib/supabase/{client,server,admin}.ts` |
| Session refresh + route guards | `src/proxy.ts` *(Next 16 renamed middleware → proxy)* |
| Slot logic (30-min, IST-aware) | `src/lib/slots.ts` |
| Notifications (Resend + Twilio) | `src/lib/notify.ts` |
| Admin session (signed cookie) | `src/lib/admin-auth.ts` |
| Booking + availability APIs | `src/app/api/{bookings,availability}/route.ts` |
| Admin login/logout APIs | `src/app/api/admin/{login,logout}/route.ts` |
| Magic-link callback | `src/app/auth/callback/route.ts` |
| Booking form | `src/components/Contact.tsx` |
| Patient pages | `src/app/{login,account}/page.tsx` |
| Admin pages | `src/app/admin/{login/,}page.tsx`, `src/app/admin/actions.ts` |
| Database schema | `supabase/migration.sql` |

**Concurrency safety:** the partial unique index on `(slot_date, slot_time)`
(excluding cancelled rows) guarantees a slot can never be double-booked, even if
two people submit at the same instant — the second insert fails and that user is
asked to pick another slot.
