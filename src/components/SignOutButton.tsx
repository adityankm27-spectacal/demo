"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={signOut}
      className="cursor-pointer rounded-full border border-brand-200 px-4 py-2 text-sm font-medium text-brand-800 transition-colors hover:border-brand-400 hover:bg-brand-50"
    >
      Sign out
    </button>
  );
}
