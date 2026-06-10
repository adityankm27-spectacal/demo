"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

/* ═══════════════════════════════════════════════════════════════
   AnimatedBackground — site-wide ambient layer
   ───────────────────────────────────────────────────────────────
   Mounted once in the root layout, fixed across the whole viewport,
   behind all content (-z-10), pointer-events: none.

   Five stacked layers, each GPU-accelerated (transform / opacity only):
     1. Base pastel gradient
     2. Aurora blobs        — large blurred orbs, slow drift   (parallax A)
     3. Flowing mesh waves   — topographic contour lines        (parallax B)
     4. Bottom wave ribbons  — gradient sine fills
     5. Floating particles   — glowing dots                     (parallax C)

   Particle / blob data is hard-coded (not Math.random) so server and
   client render identically — no hydration mismatch.
   Honours prefers-reduced-motion with a plain static gradient.
═══════════════════════════════════════════════════════════════ */

/* ── Aurora blobs ─────────────────────────────────────────── */
const BLOBS = [
  { c: "rgba(196,162,101,0.18)", s: 720, blur: 120, l: "6%",  t: "2%",  mx: [0, 32, -22, 16, 0],  my: [0, -26, 38, -12, 0], dur: 26 },
  { c: "rgba(47,138,141,0.14)",  s: 620, blur: 110, l: "74%", t: "6%",  mx: [0, -24, 28, -16, 0], my: [0, 32, -22, 16, 0],  dur: 31 },
  { c: "rgba(196,162,101,0.12)", s: 520, blur: 100, l: "44%", t: "55%", mx: [0, 18, -32, 22, 0],  my: [0, -16, 28, -22, 0], dur: 23 },
  { c: "rgba(78,165,168,0.12)",  s: 580, blur: 130, l: "16%", t: "72%", mx: [0, -28, 16, -10, 0], my: [0, 22, -34, 12, 0],  dur: 38 },
  { c: "rgba(176,141,82,0.10)",  s: 440, blur: 90,  l: "82%", t: "68%", mx: [0, 22, -12, 26, 0],  my: [0, -22, 12, -26, 0], dur: 28 },
];

/* ── Floating particles (deterministic) ───────────────────── */
const PARTICLES = [
  { x: 8,  y: 16, s: 7,  c: "#c4a265", o: 0.28, dur: 9,  delay: 0   },
  { x: 78, y: 11, s: 9,  c: "#2f8a8d", o: 0.22, dur: 13, delay: 1.5 },
  { x: 22, y: 64, s: 6,  c: "#b08d52", o: 0.26, dur: 10, delay: 3   },
  { x: 60, y: 74, s: 8,  c: "#4ea5a8", o: 0.20, dur: 14, delay: 0.7 },
  { x: 90, y: 40, s: 6,  c: "#c4a265", o: 0.24, dur: 8,  delay: 2   },
  { x: 38, y: 87, s: 10, c: "#2f8a8d", o: 0.18, dur: 17, delay: 4   },
  { x: 54, y: 28, s: 5,  c: "#c4a265", o: 0.28, dur: 7,  delay: 1   },
  { x: 15, y: 48, s: 7,  c: "#b08d52", o: 0.22, dur: 12, delay: 3.5 },
  { x: 70, y: 56, s: 6,  c: "#4ea5a8", o: 0.24, dur: 9,  delay: 0.5 },
  { x: 45, y: 9,  s: 8,  c: "#c4a265", o: 0.20, dur: 15, delay: 2.5 },
  { x: 85, y: 80, s: 5,  c: "#2f8a8d", o: 0.22, dur: 11, delay: 1.2 },
  { x: 30, y: 36, s: 7,  c: "#c4a265", o: 0.18, dur: 16, delay: 4.5 },
  { x: 64, y: 90, s: 6,  c: "#b08d52", o: 0.22, dur: 10, delay: 0.3 },
  { x: 6,  y: 82, s: 8,  c: "#4ea5a8", o: 0.18, dur: 18, delay: 2.8 },
  { x: 95, y: 22, s: 5,  c: "#c4a265", o: 0.26, dur: 8,  delay: 3.2 },
  { x: 48, y: 52, s: 6,  c: "#2f8a8d", o: 0.20, dur: 13, delay: 1.8 },
];

/* ── Topographic contour line sets (the screenshot's signature) ─
   Each entry is a flowing curve drawn at full width (2×) so it can
   translate horizontally without exposing an edge. */
const CONTOURS = [
  "M0,40 C200,10 360,70 560,42 C760,14 920,72 1120,44 C1320,16 1440,52 1440,40",
  "M0,58 C180,30 380,88 600,58 C820,28 1000,86 1200,58 C1340,38 1420,64 1440,58",
  "M0,76 C220,48 400,104 620,76 C840,48 1020,102 1240,76 C1360,58 1420,82 1440,76",
  "M0,94 C160,66 360,120 580,94 C800,66 980,118 1180,94 C1320,76 1420,100 1440,94",
];

/* Bottom gradient wave fills */
const WAVE_A = "M0,60 C120,30 240,90 360,60 C480,30 600,90 720,60 C840,30 960,90 1080,60 C1200,30 1320,90 1440,60 L1440,200 L0,200 Z";
const WAVE_B = "M0,80 C100,50 220,110 340,80 C460,50 580,110 700,80 C820,50 940,110 1060,80 C1180,50 1300,110 1440,80 L1440,200 L0,200 Z";

export function AnimatedBackground() {
  const reduce = useReducedMotion();

  /* Mouse parallax — three layers move at different rates */
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const axMv = useSpring(rawX, { stiffness: 45,  damping: 22 }); // blobs (slow)
  const ayMv = useSpring(rawY, { stiffness: 45,  damping: 22 });
  const bxMv = useSpring(rawX, { stiffness: 70,  damping: 22 }); // contours (mid)
  const byMv = useSpring(rawY, { stiffness: 70,  damping: 22 });
  const cxMv = useSpring(rawX, { stiffness: 110, damping: 20 }); // particles (fast)
  const cyMv = useSpring(rawY, { stiffness: 110, damping: 20 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth  - 0.5) * 16);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 16);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduce, rawX, rawY]);

  /* ── Reduced motion: static gradient only ── */
  if (reduce) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{ background: "linear-gradient(160deg,#fdfaf6 0%,#f7f1e8 40%,#fdfaf6 70%,#f2ede4 100%)" }}
      />
    );
  }

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

      {/* 1 ── Base gradient ─────────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(160deg,#fdfaf6 0%,#f7f1e8 35%,#fdfaf6 65%,#f2ede4 100%)" }}
      />

      {/* 2 ── Aurora blobs (parallax A) ─────────────────────── */}
      <motion.div className="absolute inset-0" style={{ x: axMv, y: ayMv, willChange: "transform" }}>
        {BLOBS.map((b, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: b.s, height: b.s,
              background: b.c,
              filter: `blur(${b.blur}px)`,
              left: b.l, top: b.t,
              translateX: "-50%", translateY: "-50%",
              willChange: "transform",
            }}
            animate={{ x: b.mx, y: b.my }}
            transition={{ duration: b.dur, repeat: Infinity, ease: "easeInOut", delay: i * 1.5 }}
          />
        ))}
      </motion.div>

      {/* 3 ── Topographic contour lines (parallax B) ────────── */}
      <motion.div className="absolute inset-0" style={{ x: bxMv, y: byMv, willChange: "transform" }}>
        {/* Right-side flowing cluster — the screenshot's hallmark */}
        <motion.svg
          className="absolute right-[-10%] top-[6%] w-[80%]"
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          style={{ height: "70vh", opacity: 0.7 }}
          animate={{ x: [0, -60, 0], y: [0, 18, 0] }}
          transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
        >
          <defs>
            <linearGradient id="abContourR" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#c4a265" stopOpacity="0" />
              <stop offset="40%"  stopColor="#b08d52" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#2f8a8d" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          {CONTOURS.map((d, i) => (
            <g key={i} transform={`translate(0 ${i * 8})`}>
              <path d={d} fill="none" stroke="url(#abContourR)" strokeWidth="1.1" strokeOpacity="0.32" />
            </g>
          ))}
          {/* Echo the set a second time, denser, for the woven look */}
          {CONTOURS.map((d, i) => (
            <g key={`b${i}`} transform={`translate(0 ${i * 8 + 34}) scale(1 0.92)`}>
              <path d={d} fill="none" stroke="url(#abContourR)" strokeWidth="0.9" strokeOpacity="0.24" />
            </g>
          ))}
        </motion.svg>

        {/* Left-side faint mirror cluster for balance */}
        <motion.svg
          className="absolute left-[-12%] top-[40%] w-[70%]"
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          style={{ height: "55vh", opacity: 0.5, transform: "scaleX(-1)" }}
          animate={{ x: [0, 50, 0], y: [0, -14, 0] }}
          transition={{ duration: 42, repeat: Infinity, ease: "easeInOut" }}
        >
          <defs>
            <linearGradient id="abContourL" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#c4a265" stopOpacity="0" />
              <stop offset="50%"  stopColor="#4ea5a8" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#2f8a8d" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          {CONTOURS.map((d, i) => (
            <g key={i} transform={`translate(0 ${i * 9})`}>
              <path d={d} fill="none" stroke="url(#abContourL)" strokeWidth="0.9" strokeOpacity="0.24" />
            </g>
          ))}
        </motion.svg>

        {/* Mid-page horizontal accent threads */}
        <motion.svg
          className="absolute left-0 top-[34%] w-[200%]"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          style={{ height: 60, opacity: 0.22 }}
          animate={{ x: [-160, 160, -160] }}
          transition={{ duration: 46, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M0,30 C200,10 400,50 600,30 C800,10 1000,50 1200,30 C1300,20 1380,35 1440,30"
            fill="none" stroke="#c4a265" strokeWidth="0.8" />
          <path d="M0,42 C180,22 380,62 580,42 C780,22 980,62 1180,42 C1320,28 1400,48 1440,42"
            fill="none" stroke="#4ea5a8" strokeWidth="0.6" />
        </motion.svg>
      </motion.div>

      {/* 4 ── Bottom wave ribbons ───────────────────────────── */}
      <motion.svg
        className="absolute bottom-0 left-0 w-[200%]"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        style={{ height: "26vh", minHeight: 170 }}
        animate={{ x: [0, -200, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="abWaveA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#c4a265" stopOpacity="0.10" />
            <stop offset="50%"  stopColor="#4ea5a8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#c4a265" stopOpacity="0.10" />
          </linearGradient>
        </defs>
        <path d={WAVE_A} fill="url(#abWaveA)" />
        <path d={WAVE_A} fill="none" stroke="#c4a265" strokeWidth="1" strokeOpacity="0.12" />
      </motion.svg>

      <motion.svg
        className="absolute bottom-0 left-0 w-[200%]"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        style={{ height: "19vh", minHeight: 125 }}
        animate={{ x: [0, 240, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="abWaveB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#b08d52" stopOpacity="0.08" />
            <stop offset="50%"  stopColor="#2f8a8d" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#b08d52" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <path d={WAVE_B} fill="url(#abWaveB)" />
        <path d={WAVE_B} fill="none" stroke="#2f8a8d" strokeWidth="0.9" strokeOpacity="0.10" />
      </motion.svg>

      {/* 5 ── Floating particles (parallax C) ───────────────── */}
      <motion.div className="absolute inset-0" style={{ x: cxMv, y: cyMv, willChange: "transform" }}>
        {PARTICLES.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`, top: `${p.y}%`,
              width: p.s, height: p.s,
              background: p.c,
              opacity: p.o,
              filter: `blur(${Math.max(0.5, p.s * 0.3)}px)`,
              boxShadow: `0 0 ${p.s * 2}px ${p.c}`,
              willChange: "transform, opacity",
            }}
            animate={{
              y:       [0, -(10 + p.s * 2), 0],
              x:       [0, i % 2 === 0 ? 8 : -8, 0],
              opacity: [p.o, Math.min(p.o * 1.5, 0.6), p.o],
              scale:   [1, 1.35, 1],
            }}
            transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
          />
        ))}
      </motion.div>

      {/* 6 ── Top shimmer line ──────────────────────────────── */}
      <motion.div
        className="absolute left-0 right-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg,transparent 0%,#c4a265 20%,#4ea5a8 50%,#c4a265 80%,transparent 100%)",
        }}
        animate={{ opacity: [0.06, 0.16, 0.06], scaleX: [0.5, 1, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
