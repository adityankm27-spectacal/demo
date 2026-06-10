"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/env";
import { site } from "@/lib/site";
import { ToothIcon, CheckIcon } from "@/components/Icons";

function LoginInner() {
  const params = useSearchParams();
  const next = params.get("next") ?? "/account";
  const linkError = params.get("error") === "link";

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(
    linkError ? "That sign-in link was invalid or expired. Please request a new one." : null,
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured) {
      setError("Accounts aren't enabled yet. Please call or WhatsApp us to book.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        },
      });
      if (error) {
        setError(error.message);
        setStatus("error");
      } else {
        setStatus("sent");
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-16">
      <Link href="/" className="mb-8 flex items-center gap-2.5 font-heading text-brand-900">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">
          <ToothIcon className="h-5 w-5" />
        </span>
        <span className="text-lg font-semibold">{site.name}</span>
      </Link>

      <div className="rounded-3xl border border-brand-100 bg-white p-8 shadow-lift">
        {status === "sent" ? (
          <div className="text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-600 text-white">
              <CheckIcon className="h-7 w-7" />
            </span>
            <h1 className="mt-5 font-heading text-2xl font-semibold text-brand-900">
              Check your inbox
            </h1>
            <p className="mt-2 text-ink-soft">
              We&apos;ve emailed a secure sign-in link to{" "}
              <span className="font-medium text-brand-900">{email}</span>. Click it
              to access your appointments.
            </p>
          </div>
        ) : (
          <>
            <h1 className="font-heading text-2xl font-semibold text-brand-900">
              Sign in
            </h1>
            <p className="mt-2 text-sm text-ink-soft">
              Enter your email and we&apos;ll send you a secure link — no password
              needed.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-brand-900"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="min-h-12 w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-brand-900 placeholder:text-ink-soft/60 transition-colors focus:border-brand-500"
                  placeholder="you@example.com"
                />
              </div>
              {error && (
                <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent-600 px-6 py-3.5 font-medium text-white transition-colors duration-200 hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send sign-in link"}
              </button>
            </form>
          </>
        )}
      </div>

      <p className="mt-6 text-center text-sm text-ink-soft">
        <Link href="/" className="underline-offset-4 hover:underline">
          ← Back to home
        </Link>
      </p>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginInner />
    </Suspense>
  );
}
