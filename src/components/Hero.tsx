"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/site";
import { ContactActions } from "./Cta";
import { CheckIcon, ShieldIcon, StarIcon, ClockIcon } from "./Icons";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";

const easeOut = [0.22, 1, 0.36, 1] as const;

/* ── content revealed after video fully expands ─────────── */
function HeroContent() {
  const reduce = useReducedMotion();
  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const child = {
    hidden: reduce ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
  };

  return (
    <div
      className="w-full"
      style={{
        background:
          "linear-gradient(180deg, rgba(196,162,101,0.05) 0%, #fdfaf6 8%, #fdfaf6 100%)",
      }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-28 lg:pt-20">
        <motion.div variants={parent} initial="hidden" animate="show">
          <motion.span
            variants={child}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-brand-800"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-600" />
            </span>
            Now accepting new patients in Nerul
          </motion.span>

          <motion.h2
            variants={child}
            className="mt-5 font-heading text-4xl font-semibold leading-[1.1] tracking-wide text-brand-900 sm:text-5xl lg:text-6xl"
          >
            A healthier smile,
            <br />
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              gently delivered.
            </span>
          </motion.h2>

          <motion.p
            variants={child}
            className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft"
          >
            {site.name} is a modern dental clinic in Nerul, Navi Mumbai —
            combining advanced technology with calm, painless care for your whole family.
          </motion.p>

          <motion.div variants={child} className="mt-7">
            <ContactActions size="lg" />
          </motion.div>

          <motion.ul
            variants={child}
            className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft"
          >
            {[
              "Painless, anxiety-free treatment",
              "Transparent pricing & EMI",
              "Strict sterilisation",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-accent-600" />
                {t}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Glass info card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 36, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, ease: easeOut, delay: 0.25 }}
          className="relative"
        >
          <div className="relative mx-auto max-w-md rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lift backdrop-blur-md sm:p-7">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-white">
                <StarIcon className="h-6 w-6" />
              </div>
              <div>
                <p className="flex items-center gap-1 font-heading text-lg font-semibold text-brand-900">
                  {site.stats[2].value}
                  <span className="flex text-accent-500">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <StarIcon key={i} className="h-4 w-4" />
                    ))}
                  </span>
                </p>
                <p className="text-sm text-ink-soft">Rated by 800+ patients</p>
              </div>
            </div>

            <div className="my-5 h-px bg-gradient-to-r from-transparent via-brand-100 to-transparent" />

            <ul className="space-y-4">
              <Feature
                icon={<ShieldIcon className="h-5 w-5" />}
                title="Hospital-grade sterilisation"
                body="Autoclaved instruments & single-use disposables, every visit."
              />
              <Feature
                icon={<ClockIcon className="h-5 w-5" />}
                title="Same-day emergency slots"
                body="In pain today? We keep slots open for urgent care."
              />
              <Feature
                icon={<CheckIcon className="h-5 w-5" />}
                title="Digital, see-first dentistry"
                body="Preview implants & smile makeovers before we begin."
              />
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Feature({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <li className="flex gap-3.5">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
        {icon}
      </span>
      <div>
        <p className="font-medium text-brand-900">{title}</p>
        <p className="text-sm text-ink-soft">{body}</p>
      </div>
    </li>
  );
}

/* ── main hero export ────────────────────────────────────── */
export function Hero() {
  return (
    <ScrollExpandMedia
      mediaType="video"
      mediaSrc="/videos/hero.mp4"
      bgImageSrc="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&auto=format&fit=crop&q=80"
      title="Nerul Smile"
      date="Navi Mumbai · Nerul"
      scrollToExpand="Scroll to explore"
      textBlend={false}
    >
      <HeroContent />
    </ScrollExpandMedia>
  );
}
