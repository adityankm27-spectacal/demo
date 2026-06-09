"use client";

import { motion } from "framer-motion";
import WaveBackground from "@/components/ui/wave-background";

/* ─── Orb definitions ───────────────────────────────────────
   Each orb drifts in a slow, unique figure-eight-ish path.
   Brand palette: teal (#0891b2), mint (#06b6d4), emerald (#059669), cyan (#22d3ee)
─────────────────────────────────────────────────────────── */
const orbs = [
  {
    color: "rgba(8,145,178,0.22)",   // brand-600 teal
    size: 600,
    blur: 120,
    x: ["8%",  "22%", "12%",  "5%",  "8%"],
    y: ["10%", "30%", "55%",  "28%", "10%"],
    dur: 28,
  },
  {
    color: "rgba(5,150,105,0.18)",   // accent-600 emerald
    size: 520,
    blur: 110,
    x: ["75%", "60%", "72%", "85%", "75%"],
    y: ["15%", "45%", "70%", "40%", "15%"],
    dur: 34,
  },
  {
    color: "rgba(34,211,238,0.16)",  // cyan-400
    size: 440,
    blur: 100,
    x: ["45%", "58%", "38%", "50%", "45%"],
    y: ["5%",  "35%", "20%", "60%", "5%"],
    dur: 22,
  },
  {
    color: "rgba(14,116,144,0.14)",  // brand-700
    size: 480,
    blur: 130,
    x: ["20%", "38%", "28%", "15%", "20%"],
    y: ["65%", "80%", "50%", "75%", "65%"],
    dur: 38,
  },
  {
    color: "rgba(6,182,212,0.13)",   // cyan-500
    size: 360,
    blur: 90,
    x: ["82%", "70%", "88%", "76%", "82%"],
    y: ["72%", "55%", "88%", "65%", "72%"],
    dur: 26,
  },
];

export function GlobalWave() {
  return (
    <>
      {/* WebGL flowing wave — very subtle base texture */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        <WaveBackground opacity={0.12} resolutionScale={0.4} />
      </div>

      {/* Drifting aurora orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
        {orbs.map((orb, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width:  orb.size,
              height: orb.size,
              background: orb.color,
              filter: `blur(${orb.blur}px)`,
              translateX: "-50%",
              translateY: "-50%",
            }}
            animate={{ left: orb.x, top: orb.y }}
            transition={{
              duration: orb.dur,
              repeat: Infinity,
              ease: "easeInOut",
              repeatType: "loop",
            }}
          />
        ))}
      </div>
    </>
  );
}
