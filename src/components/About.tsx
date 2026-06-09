"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { CheckIcon } from "./Icons";

const reasons = [
  "Senior specialists for every treatment — no rushed appointments",
  "Latest equipment: digital X-rays, intra-oral cameras, CBCT-guided implants",
  "Calm, spa-like environment designed to ease anxiety",
  "Honest treatment plans with itemised, upfront estimates",
];

/** Counts up to a numeric target when scrolled into view. */
function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1]) : null;
  const suffix = match ? match[2] : "";
  const decimals = match && match[1].includes(".") ? 1 : 0;

  useEffect(() => {
    if (!inView || target === null) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1200;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay((eased * target).toFixed(decimals) + suffix);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, suffix, decimals, value, reduce]);

  return <span ref={ref}>{target === null ? value : display}</span>;
}

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white/30 py-20 backdrop-blur-sm sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
              Why {site.name}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-3xl font-bold text-brand-900 sm:text-4xl">
              Dentistry that feels reassuring, not nerve-wracking
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              We built {site.name} around one idea: world-class clinical care
              should also feel calm and human. Every detail, from our gentle
              techniques to our transparent pricing, is designed with you in
              mind.
            </p>
          </Reveal>

          <ul className="mt-7 space-y-3.5">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r} delay={0.12 + i * 0.06}>
                <div className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-600 text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="text-brand-900">{r}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-4">
            {site.stats.map((s, i) => (
              <motion.div
                key={s.label}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`rounded-2xl border border-brand-100 bg-white p-6 text-center shadow-soft ${
                  i % 2 === 0 ? "sm:translate-y-4" : ""
                }`}
              >
                <p className="font-heading text-4xl font-bold text-brand-700">
                  <Counter value={s.value} />
                </p>
                <p className="mt-1 text-sm font-medium text-ink-soft">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
