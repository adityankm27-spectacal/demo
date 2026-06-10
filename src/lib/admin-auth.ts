/**
 * Admin session: a stateless, HMAC-signed cookie.
 *
 * Staff authenticate at /admin/login with a shared password (ADMIN_PASSWORD).
 * On success we issue a signed token containing only an expiry; there are no
 * server-side sessions to store. Uses the Web Crypto API so the same code runs
 * in the proxy (edge) and in route handlers (node).
 */

import { env } from "@/lib/env";

export const ADMIN_COOKIE = "ss_admin";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(padded + "=".repeat((4 - (padded.length % 4)) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function hmacKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(env.admin.sessionSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

/** Constant-time string comparison. */
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function verifyAdminPassword(password: string): boolean {
  if (!env.admin.password) return false;
  return timingSafeEqual(password, env.admin.password);
}

/** Issue a signed admin token valid for SESSION_TTL_SECONDS. */
export async function createAdminToken(): Promise<string> {
  const payload = { exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS };
  const body = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const key = await hmacKey();
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
  return `${body}.${toBase64Url(new Uint8Array(sig))}`;
}

/** Verify a signed admin token (signature + expiry). */
export async function verifyAdminToken(token: string | undefined): Promise<boolean> {
  if (!token || !env.admin.sessionSecret) return false;
  const [body, sig] = token.split(".");
  if (!body || !sig) return false;
  try {
    const key = await hmacKey();
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      fromBase64Url(sig) as BufferSource,
      new TextEncoder().encode(body),
    );
    if (!valid) return false;
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(body)));
    return typeof payload.exp === "number" && payload.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export const ADMIN_COOKIE_MAX_AGE = SESSION_TTL_SECONDS;
