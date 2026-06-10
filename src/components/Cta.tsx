"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { CalendarIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

const sizes = {
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-base",
};

type Variant = "solid" | "outline" | "ghost" | "whatsapp";

const variants: Record<Variant, string> = {
  solid:
    "bg-accent-600 text-white shadow-soft hover:bg-accent-700 focus-visible:bg-accent-700",
  outline:
    "border border-brand-200 bg-white text-brand-800 hover:border-brand-400 hover:bg-brand-50",
  ghost: "text-brand-800 hover:bg-brand-50",
  whatsapp: "bg-[#1faf54] text-white hover:bg-[#199a49]",
};

export function CtaLink({
  href,
  children,
  variant = "solid",
  size = "md",
  external,
  className = "",
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  external?: boolean;
  className?: string;
  "aria-label"?: string;
}) {
  const cls = `group inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 cursor-pointer ${sizes[size]} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

/** The three primary actions, used in hero, contact and the mobile bar. */
export function ContactActions({ size = "md" }: { size?: keyof typeof sizes }) {
  function scrollToBook(e: React.MouseEvent) {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("hero-jump", { detail: "book" }));
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={scrollToBook}
        className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 cursor-pointer ${sizes[size]} ${variants.solid}`}
      >
        <CalendarIcon className="h-5 w-5" />
        Book appointment
      </button>
      <CtaLink href={site.phoneHref} variant="outline" size={size} aria-label="Call the clinic">
        <PhoneIcon className="h-5 w-5" />
        Call now
      </CtaLink>
      <CtaLink
        href={site.whatsappHref}
        variant="whatsapp"
        size={size}
        external
        aria-label="Message us on WhatsApp"
      >
        <WhatsAppIcon className="h-5 w-5" />
        WhatsApp
      </CtaLink>
    </div>
  );
}
