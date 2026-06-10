"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { site } from "@/lib/site";
import { ShieldIcon } from "@/components/Icons";

function AdminLoginInner() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/admin";

  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push(next);
        router.refresh();
      } else {
        setError(data.error ?? "Incorrect password.");
        setSubmitting(false);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-16">
      <Link href="/" className="mb-8 flex items-center gap-2.5 font-heading text-brand-900">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-700 text-white">
          <ShieldIcon className="h-5 w-5" />
        </span>
        <span className="text-lg font-semibold">{site.name} · Admin</span>
      </Link>

      <div className="rounded-3xl border border-brand-100 bg-white p-8 shadow-lift">
        <h1 className="font-heading text-2xl font-semibold text-brand-900">
          Staff sign in
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Enter the clinic admin password to view and manage bookings.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-brand-900"
            >
              Admin password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="min-h-12 w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-brand-900 transition-colors focus:border-brand-500"
              placeholder="••••••••"
            />
          </div>
          {error && (
            <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-700 px-6 py-3.5 font-medium text-white transition-colors duration-200 hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <AdminLoginInner />
    </Suspense>
  );
}
