'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type TypewriterPerson = {
  image: string;
  text: string;
  name: string;
  jobtitle: string;
  /** optional — silently skipped if file not found */
  audio?: string;
};

type ComponentProps = {
  people: TypewriterPerson[];
  /** Accent color for hovered border & cursor. Defaults to brand teal. */
  accentColor?: string;
};

export const TypewriterTestimonial: React.FC<ComponentProps> = ({
  people,
  accentColor = '#0891b2',
}) => {
  const [hoveredIndex, setHoveredIndex]     = useState<number | null>(null);
  const [hasBeenHovered, setHasBeenHovered] = useState<boolean[]>(
    new Array(people.length).fill(false),
  );
  const [typedText, setTypedText]           = useState('');

  const audioRef            = useRef<HTMLAudioElement | null>(null);
  const typeTimerRef        = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ── audio helpers ── */
  const stopAudio = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    audioRef.current.src = '';
    audioRef.current.load();
    audioRef.current = null;
  }, []);

  /* ── typewriter helpers ── */
  const startTypewriter = useCallback((text: string) => {
    if (typeTimerRef.current) clearTimeout(typeTimerRef.current);
    setTypedText('');
    let i = 0;
    const tick = () => {
      if (i <= text.length) {
        setTypedText(text.slice(0, i));
        i++;
        typeTimerRef.current = setTimeout(tick, 42);
      }
    };
    tick();
  }, []);

  const stopTypewriter = useCallback(() => {
    if (typeTimerRef.current) clearTimeout(typeTimerRef.current);
    typeTimerRef.current = null;
    setTypedText('');
  }, []);

  /* ── event handlers ── */
  const handleEnter = useCallback(
    (index: number) => {
      stopAudio();
      setHoveredIndex(index);

      if (people[index].audio) {
        const a = new Audio(`/audio/${people[index].audio}`);
        audioRef.current = a;
        a.play().catch(() => {/* silent — no audio files in dev */});
      }

      setHasBeenHovered(prev => {
        const next = [...prev];
        next[index] = true;
        return next;
      });

      startTypewriter(people[index].text);
    },
    [people, stopAudio, startTypewriter],
  );

  const handleLeave = useCallback(() => {
    stopAudio();
    setHoveredIndex(null);
    stopTypewriter();
  }, [stopAudio, stopTypewriter]);

  /* ── cleanup ── */
  useEffect(() => () => { stopAudio(); stopTypewriter(); }, [stopAudio, stopTypewriter]);

  return (
    <div className="flex flex-wrap items-end justify-center gap-10 sm:gap-14">
      {people.map((person, index) => {
        const isHovered = hoveredIndex === index;
        const wasHovered = hasBeenHovered[index];

        return (
          <motion.div
            key={index}
            className="relative flex flex-col items-center"
            onMouseEnter={() => handleEnter(index)}
            onMouseLeave={handleLeave}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Avatar */}
            <motion.img
              src={person.image}
              alt={person.name}
              className="h-24 w-24 rounded-full object-cover shadow-[0_4px_20px_rgba(8,145,178,0.14)]"
              animate={{
                borderWidth: 3,
                borderStyle: 'solid',
                borderColor: (isHovered || wasHovered) ? accentColor : 'rgba(226,232,240,0.8)',
              }}
              transition={{ duration: 0.25 }}
            />

            {/* Name + role below avatar */}
            <p className="mt-3 text-center text-[13px] font-semibold text-brand-900">
              {person.name.replace('Dr. ', 'Dr. ')}
            </p>
            <p className="mt-0.5 text-center text-[11px] text-ink-soft/65">{person.jobtitle}</p>

            {/* Speech bubble */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.86, y: 6 }}
                  animate={{ opacity: 1, scale: 1,    y: 0  }}
                  exit={{   opacity: 0, scale: 0.86, y: 6  }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-[calc(100%+14px)] left-1/2 z-50 w-64 -translate-x-1/2"
                >
                  {/* Card */}
                  <div
                    className="relative rounded-2xl border border-brand-100/80 px-4 py-3.5 shadow-[0_8px_40px_rgba(8,145,178,0.18)]"
                    style={{
                      background:
                        'linear-gradient(135deg,rgba(255,255,255,0.98) 0%,rgba(207,250,254,0.55) 100%)',
                      backdropFilter: 'blur(16px)',
                    }}
                  >
                    {/* Accent top bar */}
                    <div
                      className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl"
                      style={{ background: `linear-gradient(90deg,${accentColor},${accentColor}88)` }}
                    />

                    {/* Typewriter text */}
                    <div className="min-h-[4.5rem] text-[13px] leading-relaxed text-ink-soft">
                      {typedText}
                      <span
                        className="animate-pulse font-light"
                        style={{ color: accentColor }}
                      >
                        |
                      </span>
                    </div>

                    {/* Author */}
                    <div className="mt-2.5 flex items-center gap-2.5 border-t border-brand-50 pt-2.5">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="h-7 w-7 rounded-full object-cover"
                        style={{ border: `2px solid ${accentColor}40` }}
                      />
                      <div>
                        <p className="text-[12px] font-semibold text-brand-900">{person.name}</p>
                        <p className="text-[11px] text-ink-soft/70">{person.jobtitle}</p>
                      </div>
                    </div>

                    {/* Triangle tail — points up toward avatar */}
                    <div
                      className="absolute -top-[7px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 rounded-sm border-t border-l border-brand-100/60"
                      style={{
                        background:
                          'linear-gradient(315deg,transparent 50%,rgba(255,255,255,0.98) 100%)',
                        backdropFilter: 'blur(8px)',
                      }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};
