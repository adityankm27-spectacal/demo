"use client";

import { cn } from "@/lib/utils";

interface DisplayCardProps {
  className?: string;
  style?: React.CSSProperties;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  date?: string;
  iconClassName?: string;
  titleClassName?: string;
  /** Extra slot rendered below description — used for creds/bio */
  footer?: React.ReactNode;
}

export function DisplayCard({
  className,
  style,
  icon,
  title = "Doctor",
  description = "Specialist",
  date = "Nerul Smile Studio",
  footer,
}: DisplayCardProps) {
  return (
    <div
      style={style}
      className={cn(
        // Base geometry — same skew trick as the original
        "relative flex h-36 w-[18rem] -skew-y-[5deg] select-none flex-col justify-between rounded-2xl px-5 py-4 transition-all duration-500",
        // Icy glass layer
        "bg-gradient-to-br from-white/70 via-brand-50/60 to-brand-100/40",
        "backdrop-blur-xl border border-white/70",
        // Layered shadow: soft depth + brand glow
        "shadow-[0_2px_0_rgba(255,255,255,0.9)_inset,0_8px_32px_rgba(8,145,178,0.10),0_1px_2px_rgba(8,145,178,0.06)]",
        // Hover: lift + stronger brand glow
        "hover:shadow-[0_2px_0_rgba(255,255,255,0.9)_inset,0_16px_48px_rgba(8,145,178,0.18),0_2px_6px_rgba(8,145,178,0.10)]",
        "hover:border-brand-200/80 hover:from-white/85 hover:via-brand-50/70 hover:to-cyan-50/50",
        "[&>*]:flex [&>*]:items-center [&>*]:gap-2",
        className
      )}
    >
      {/* Top row: icon + name */}
      <div>
        {icon && (
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-brand-100/80 bg-white/80 shadow-[0_1px_4px_rgba(8,145,178,0.12)]"
            aria-hidden
          >
            {icon}
          </span>
        )}
        <p className="font-heading text-base font-semibold text-brand-900 leading-tight">
          {title}
        </p>
      </div>

      {/* Middle: role */}
      <p className="whitespace-nowrap text-sm font-medium text-brand-700">
        {description}
      </p>

      {/* Bottom: creds or clinic */}
      <div className="!flex-col !items-start !gap-0.5">
        {footer ? (
          <div className="text-xs text-ink-soft leading-relaxed">{footer}</div>
        ) : (
          <p className="text-xs text-ink-soft">{date}</p>
        )}
      </div>
    </div>
  );
}

interface DisplayCardsProps {
  cards?: DisplayCardProps[];
}

export default function DisplayCards({ cards = [] }: DisplayCardsProps) {
  return (
    // Explicit height = card height (144px) + 120px top peek room + 20px bottom room
    <div className="relative" style={{ height: 320, width: 312 }}>
      {cards.map((cardProps, index) => (
        <DisplayCard key={index} {...cardProps} />
      ))}
    </div>
  );
}
