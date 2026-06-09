import { ShieldIcon, StarIcon, CheckIcon, ClockIcon } from "./Icons";

const items = [
  { icon: ShieldIcon, text: "Sterilised & single-use" },
  { icon: StarIcon, text: "4.9★ on Google" },
  { icon: CheckIcon, text: "No-cost EMI available" },
  { icon: ClockIcon, text: "Same-day emergencies" },
  { icon: CheckIcon, text: "Painless techniques" },
  { icon: ShieldIcon, text: "Digital X-rays (low radiation)" },
];

export function TrustBar() {
  // Duplicate the list so the marquee loops seamlessly at -50%.
  const loop = [...items, ...items];
  return (
    <section
      aria-label="What we promise"
      className="border-y border-brand-100/60 bg-white/40 py-4 backdrop-blur-sm"
    >
      <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="animate-marquee flex shrink-0 items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
          {loop.map((it, i) => (
            <li
              key={i}
              className="flex items-center gap-2.5 whitespace-nowrap text-sm font-medium text-brand-800"
              aria-hidden={i >= items.length}
            >
              <it.icon className="h-5 w-5 text-brand-500" />
              {it.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
