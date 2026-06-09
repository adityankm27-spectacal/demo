"use client";

import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { TypewriterTestimonial, TypewriterPerson } from "@/components/ui/typewriter-testimonial";

const doctorPeople: TypewriterPerson[] = [
  {
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face",
    text: "Every patient deserves to leave without fear. I've spent 15 years proving that implant surgery can be genuinely painless — and that transforms lives.",
    name: "Dr. Aarti Deshmukh",
    jobtitle: "Founder & Implantologist",
  },
  {
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
    text: "I show patients their new smile on screen before we begin. When they see the result before it exists, they relax completely. That trust is everything.",
    name: "Dr. Rohan Kulkarni",
    jobtitle: "Cosmetic & Smile Design",
  },
  {
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face",
    text: "Straight teeth shouldn't mean years of discomfort. Clear aligners fit your life — not the other way around. My goal is simple, discreet, and done.",
    name: "Dr. Sneha Menon",
    jobtitle: "Orthodontist",
  },
];

export function Doctors() {
  return (
    <section id="doctors" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5">

        <SectionHeading
          eyebrow="Meet the Team"
          title="Specialists who genuinely care"
          subtitle="Experienced, friendly dentists committed to gentle, ethical treatment."
        />

        <Reveal delay={0.1}>
          <div
            className="mx-auto mt-14 overflow-visible rounded-3xl border border-brand-100/70 px-8 pt-12 pb-10 sm:px-14"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(207,250,254,0.38) 100%)",
              backdropFilter: "blur(12px)",
              boxShadow:
                "0 2px 0 rgba(255,255,255,0.8) inset, 0 12px 48px rgba(8,145,178,0.08), 0 1px 2px rgba(8,145,178,0.04)",
            }}
          >
            {/* Eyebrow */}
            <p className="mb-8 text-center text-[11px] font-semibold uppercase tracking-widest text-brand-500">
              Hover a photo to hear from each doctor
            </p>

            <TypewriterTestimonial people={doctorPeople} accentColor="#0891b2" />

            {/* Stats strip */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-8 border-t border-brand-100/60 pt-8">
              {[
                { value: "35+", label: "Combined years" },
                { value: "3", label: "Specialists on staff" },
                { value: "100%", label: "In-house procedures" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-heading text-2xl font-bold text-brand-700">{s.value}</p>
                  <p className="mt-0.5 text-xs text-ink-soft/70">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
