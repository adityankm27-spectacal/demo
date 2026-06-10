"use client";

import { site } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon, CalendarIcon } from "./Icons";

/** Sticky bottom action bar — phone-first, shown only on small screens. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-brand-100 bg-white/95 px-3 py-2.5 backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={site.phoneHref}
          className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl border border-brand-200 text-xs font-medium text-brand-800 transition-colors active:bg-brand-50"
          aria-label="Call the clinic"
        >
          <PhoneIcon className="h-5 w-5" />
          Call
        </a>
        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl bg-[#1faf54] text-xs font-medium text-white transition-colors active:bg-[#199a49]"
          aria-label="Message on WhatsApp"
        >
          <WhatsAppIcon className="h-5 w-5" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("hero-jump", { detail: "book" }))}
          className="flex min-h-12 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl bg-accent-600 text-xs font-medium text-white transition-colors active:bg-accent-700"
        >
          <CalendarIcon className="h-5 w-5" />
          Book
        </button>
      </div>
    </div>
  );
}
