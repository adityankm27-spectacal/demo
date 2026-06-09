"use client";

import { Star, Heart, Smile, Shield, Sparkles, Clock } from "lucide-react";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";
import { Reveal } from "./Reveal";

const patientStories = [
  {
    id: 1,
    title: "Priya S.",
    date: "Root Canal",
    content:
      "I genuinely used to fear the dentist. The team here is so calm and gentle that my root canal was completely painless. Best clinic in Nerul.",
    category: "General Dentistry",
    icon: Heart,
    relatedIds: [3, 5],
    status: "completed" as const,
    energy: 98,
  },
  {
    id: 2,
    title: "Aniket J.",
    date: "Clear Aligners",
    content:
      "My aligner journey took 9 months and the results are stunning. They explained every step and the pricing was transparent from day one.",
    category: "Orthodontics",
    icon: Smile,
    relatedIds: [5],
    status: "completed" as const,
    energy: 95,
  },
  {
    id: 3,
    title: "Mr. Fernandes",
    date: "Implants",
    content:
      "Got two implants done last year. Spotless hygiene, modern equipment, and Dr. Aarti is incredibly reassuring. Highly recommend.",
    category: "Implants",
    icon: Shield,
    relatedIds: [1, 4],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 4,
    title: "Reshma K.",
    date: "Kids Dentistry",
    content:
      "My 6-year-old actually looks forward to visits now. The kids' area and the friendly staff make all the difference.",
    category: "Paediatric",
    icon: Star,
    relatedIds: [3],
    status: "completed" as const,
    energy: 92,
  },
  {
    id: 5,
    title: "Suresh M.",
    date: "Smile Design",
    content:
      "The digital smile preview was incredible — I could see my new smile before the veneers were even placed. The final result exceeded expectations.",
    category: "Cosmetic",
    icon: Sparkles,
    relatedIds: [1, 2],
    status: "completed" as const,
    energy: 97,
  },
  {
    id: 6,
    title: "Meena V.",
    date: "Emergency Care",
    content:
      "Chipped a tooth on a Sunday evening and got an appointment first thing Monday. Painless fix, same-day, and the follow-up care was excellent.",
    category: "Emergency",
    icon: Clock,
    relatedIds: [4],
    status: "completed" as const,
    energy: 88,
  },
];

export function Testimonials() {
  return (
    <section
      id="reviews"
      className="scroll-mt-24 overflow-hidden py-20 sm:py-28"
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(236,254,255,0.35) 50%, rgba(255,255,255,0.45) 100%)",
        backdropFilter: "blur(2px)",
      }}
    >
      <div className="mx-auto max-w-6xl px-5">

        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-block rounded-full bg-brand-50 border border-brand-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
              Patient Stories
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-3xl font-bold text-brand-900 sm:text-4xl">
              Real smiles, real stories
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">
              Over 12,000 patients trust us with their smiles.
              Click any name below to read their journey.
            </p>
          </Reveal>
        </div>

        {/* Stats ribbon */}
        <Reveal delay={0.15}>
          <div className="mx-auto mt-8 flex max-w-lg items-center justify-center gap-8 rounded-2xl border border-brand-100 bg-white/80 px-6 py-4 shadow-soft backdrop-blur-sm sm:gap-12">
            {[
              { value: "4.9★", label: "Google rating" },
              { value: "800+", label: "Verified reviews" },
              { value: "100%", label: "Would recommend" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-heading text-xl font-bold text-brand-700">{s.value}</p>
                <p className="mt-0.5 text-xs text-ink-soft">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Orbital visualization — no extra wrapper box, bleeds naturally */}
        <Reveal delay={0.1}>
          <div className="relative mt-8 -mx-5 sm:mx-0">
            <RadialOrbitalTimeline timelineData={patientStories} />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-4 text-center text-xs text-ink-soft/70">
            Click a patient node to read their story · Click connected names to explore similar journeys · Click the background to reset
          </p>
        </Reveal>
      </div>
    </section>
  );
}
