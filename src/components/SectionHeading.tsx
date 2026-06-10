import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <span className="inline-block rounded-full border border-accent-600/20 bg-accent-500/8 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-600">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-4 font-heading text-3xl font-semibold text-brand-900 sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
