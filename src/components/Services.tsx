"use client";

import { motion, useReducedMotion } from "framer-motion";
import { services } from "@/lib/site";
import { serviceIcons, CheckIcon, ArrowIcon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Services() {
  const reduce = useReducedMotion();
  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };
  const card = {
    hidden: reduce ? {} : { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
  };

  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete care, all under one roof"
          subtitle="From routine check-ups to full smile makeovers — comprehensive dentistry for every member of your family."
        />

        <motion.ul
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -60px 0px" }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => {
            const Icon = serviceIcons[s.icon];
            return (
              <motion.li
                key={s.title}
                variants={card}
                className="group relative flex flex-col rounded-2xl border border-brand-100 bg-white p-6 transition-colors duration-300 hover:border-brand-300"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-brand-500 to-accent-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-brand-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {s.desc}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2 text-sm text-brand-800"
                    >
                      <CheckIcon className="h-4 w-4 shrink-0 text-accent-600" />
                      {p}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("hero-jump", { detail: "book" }))}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900"
                >
                  Book this treatment
                  <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
