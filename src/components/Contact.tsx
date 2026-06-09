"use client";

import { useState } from "react";
import { site, services } from "@/lib/site";
import { Reveal } from "./Reveal";
import { CtaLink } from "./Cta";
import {
  PhoneIcon,
  WhatsAppIcon,
  MailIcon,
  PinIcon,
  ClockIcon,
  CheckIcon,
} from "./Icons";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Demo handler — wire this to your booking backend, email service or CRM.
    setSubmitted(true);
  }

  return (
    <section id="book" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-lift">
          <div className="grid lg:grid-cols-2">
            {/* Info side */}
            <div className="mesh grain relative p-8 text-white sm:p-10" style={{ backgroundColor: "#0e7490" }}>
              <Reveal>
                <h2 className="text-3xl font-bold sm:text-4xl">
                  Book your visit
                </h2>
                <p className="mt-3 max-w-md text-brand-50">
                  Send a request and our front desk will confirm your slot, or
                  reach us instantly — whatever is easiest for you.
                </p>
              </Reveal>

              <div className="mt-8 flex flex-wrap gap-3">
                <CtaLink
                  href={site.phoneHref}
                  variant="solid"
                  aria-label="Call the clinic"
                >
                  <PhoneIcon className="h-5 w-5" />
                  Call now
                </CtaLink>
                <CtaLink
                  href={site.whatsappHref}
                  variant="whatsapp"
                  external
                  aria-label="Message us on WhatsApp"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp
                </CtaLink>
              </div>

              <ul className="mt-10 space-y-5 text-sm">
                <InfoRow icon={<PinIcon className="h-5 w-5" />} label="Visit us">
                  <a
                    href={site.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    {site.address}
                  </a>
                </InfoRow>
                <InfoRow
                  icon={<MailIcon className="h-5 w-5" />}
                  label="Email us"
                >
                  <a
                    href={site.emailHref}
                    className="underline-offset-4 hover:underline"
                  >
                    {site.email}
                  </a>
                </InfoRow>
                <InfoRow
                  icon={<ClockIcon className="h-5 w-5" />}
                  label="Opening hours"
                >
                  <ul className="space-y-0.5">
                    {site.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-6">
                        <span>{h.day}</span>
                        <span className="text-brand-100">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </InfoRow>
              </ul>
            </div>

            {/* Form side */}
            <div className="p-8 sm:p-10">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-accent-600 text-white">
                    <CheckIcon className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold text-brand-900">
                    Request received
                  </h3>
                  <p className="mt-2 max-w-sm text-ink-soft">
                    Thank you! Our team will call you shortly to confirm your
                    appointment. For anything urgent, please call us directly.
                  </p>
                  <CtaLink href={site.phoneHref} variant="outline" className="mt-6">
                    <PhoneIcon className="h-5 w-5" />
                    {site.phoneDisplay}
                  </CtaLink>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <Field id="name" label="Full name">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className={inputCls}
                      placeholder="Your name"
                    />
                  </Field>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="phone" label="Phone number">
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        className={inputCls}
                        placeholder="+91 ..."
                      />
                    </Field>
                    <Field id="service" label="Treatment">
                      <select id="service" name="service" className={inputCls} defaultValue="">
                        <option value="" disabled>
                          Select a service
                        </option>
                        {services.map((s) => (
                          <option key={s.title} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Not sure">Not sure — please advise</option>
                      </select>
                    </Field>
                  </div>
                  <Field id="message" label="Message (optional)">
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      className={inputCls}
                      placeholder="Tell us briefly what you need help with"
                    />
                  </Field>
                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent-600 px-6 py-3.5 font-medium text-white transition-colors duration-200 hover:bg-accent-700"
                  >
                    Request appointment
                  </button>
                  <p className="text-center text-xs text-ink-soft">
                    We&apos;ll never share your details. By submitting you agree
                    to be contacted about your enquiry.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Map */}
          <div className="border-t border-brand-100">
            <iframe
              title={`Map to ${site.name}`}
              src="https://www.openstreetmap.org/export/embed.html?bbox=73.00%2C19.02%2C73.05%2C19.05&layer=mapnik"
              loading="lazy"
              className="h-72 w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "min-h-12 w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-brand-900 placeholder:text-ink-soft/60 transition-colors focus:border-brand-500";

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-brand-900">
        {label}
      </label>
      {children}
    </div>
  );
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-3.5">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15">
        {icon}
      </span>
      <div>
        <p className="font-medium text-white">{label}</p>
        <div className="mt-0.5 text-brand-50">{children}</div>
      </div>
    </li>
  );
}
