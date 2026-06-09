import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const ToothIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 5.5c2-2 5-2.4 6.5-.6 1.6 1.9 1 5-.2 8.4-.7 2-.9 5.7-2.3 6.5-1.6.9-1.8-3.3-4-3.3s-2.4 4.2-4 3.3c-1.4-.8-1.6-4.5-2.3-6.5C4.5 9.9 3.9 6.8 5.5 4.9 7 3.1 10 3.5 12 5.5Z" />
  </svg>
);

export const SparkleIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3.5c.4 3.6 1.9 5.1 5.5 5.5-3.6.4-5.1 1.9-5.5 5.5-.4-3.6-1.9-5.1-5.5-5.5 3.6-.4 5.1-1.9 5.5-5.5Z" />
    <path d="M18.5 14.5c.2 1.7.9 2.4 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.1 2.3-.8 2.5-2.5Z" />
  </svg>
);

export const AlignIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="9" width="3.5" height="6" rx="1.2" />
    <rect x="8.2" y="7.5" width="3.5" height="9" rx="1.2" />
    <rect x="13.4" y="7.5" width="3.5" height="9" rx="1.2" />
    <rect x="18.6" y="9" width="2.4" height="6" rx="1.2" />
  </svg>
);

export const ImplantIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3.5c1.7 0 3 1.3 3 3 0 1.4-.8 2-1 3.5h-4c-.2-1.5-1-2.1-1-3.5 0-1.7 1.3-3 3-3Z" />
    <path d="M10.2 11h3.6M10.5 14h3M11 17h2M11.6 20h.8" />
  </svg>
);

export const ChildIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="7" r="3.2" />
    <path d="M5.5 20c.6-3.6 3.2-6 6.5-6s5.9 2.4 6.5 6" />
    <path d="M9.8 6.6h.01M14.2 6.6h.01M10.4 9c.9.7 2.3.7 3.2 0" />
  </svg>
);

export const ShieldIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3.5 19 6v5c0 4.4-3 8-7 9.5C8 19 5 15.4 5 11V6l7-2.5Z" />
    <path d="m9.2 11.8 1.9 1.9 3.7-3.8" />
  </svg>
);

export const PhoneIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6.5 4.5h3l1.2 4-2 1.3a12 12 0 0 0 5.5 5.5l1.3-2 4 1.2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 6.7a2 2 0 0 1 2-2.2Z" />
  </svg>
);

export const WhatsAppIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5 19l1.3-3.7A7.5 7.5 0 1 1 9 18.3L5 19Z" />
    <path d="M9.2 9.4c.2 2 1.8 3.6 3.8 3.9.5 0 1-.6 1.2-1 .5.2 1.1.4 1.6.7.1.6-.2 1.4-.9 1.6-2.4.6-5.9-2.7-5.5-5.2.1-.7.9-1 1.5-.9.3.5.5 1.1.7 1.6-.4.2-1 .7-1 1.2" />
  </svg>
);

export const CalendarIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="4" y="5.5" width="16" height="15" rx="2.5" />
    <path d="M4 9.5h16M8 3.5v4M16 3.5v4M9 14h2M14 14h1M9 17h2" />
  </svg>
);

export const PinIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 21c4-4 6.5-7 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 14 8 17 12 21Z" />
    <circle cx="12" cy="10.5" r="2.3" />
  </svg>
);

export const ClockIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const MailIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="m4.5 7 7.5 5 7.5-5" />
  </svg>
);

export const StarIcon = (p: IconProps) => (
  <svg {...{ ...base, fill: "currentColor", stroke: "none" }} {...p}>
    <path d="M12 3.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.5l1-5.8-4.3-4.1 5.9-.8L12 3.5Z" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4 4 10-10" />
  </svg>
);

export const ArrowIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const PlusIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const serviceIcons = {
  tooth: ToothIcon,
  sparkle: SparkleIcon,
  align: AlignIcon,
  implant: ImplantIcon,
  child: ChildIcon,
  shield: ShieldIcon,
};
