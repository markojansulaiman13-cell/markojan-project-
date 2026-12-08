"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface HighlightPhraseProps {
  text: string;
  isActive: boolean;
  onSelect: () => void;
  reducedMotion: boolean;
}

function HighlightPhrase({
  text,
  isActive,
  onSelect,
  reducedMotion,
}: HighlightPhraseProps) {
  return (
    <span
      role="button"
      tabIndex={0}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      aria-pressed={isActive}
      className="relative inline-flex cursor-pointer items-center rounded-[8px] px-[0.18em] py-[0.04em] align-baseline transition-colors duration-300"
    >
      {/* Royal-Cobalt Selection Highlight Sweep */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          scaleX: isActive ? 1 : 0,
          opacity: isActive ? 1 : 0,
        }}
        transition={
          reducedMotion
            ? { duration: 0.18 }
            : { duration: 0.52, ease: EASE_OUT_EXPO }
        }
        style={{ originX: 0 }}
        className="pointer-events-none absolute inset-0 rounded-[8px] bg-[#0044CC]"
      />

      {/* Phrase text: transitions cleanly to Pure White (#FFFFFF) when selected */}
      <span
        className={`relative z-10 transition-colors duration-300 ${
          isActive ? "text-white" : "text-[#081740]"
        }`}
      >
        {text}
      </span>

      {/* Editorial Selection Cursor Caret (overlay at trailing edge, zero layout shift) */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isActive ? 1 : 0,
          scaleY: isActive ? 1 : 0.4,
        }}
        transition={
          reducedMotion
            ? { duration: 0.15 }
            : { duration: 0.38, delay: isActive ? 0.14 : 0, ease: EASE_OUT_EXPO }
        }
        className="pointer-events-none absolute right-[0.04em] top-[0.06em] z-20 inline-flex h-[1.04em] w-[6px] flex-col items-center justify-between"
      >
        <span className="h-[6px] w-[6px] rounded-full bg-[#B8FF00]" />
        <span className="animate-caret-blink w-[2.5px] flex-1 rounded-full bg-[#B8FF00]" />
        <span className="h-[6px] w-[6px] rounded-full bg-[#B8FF00]" />
      </motion.span>
    </span>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion() ?? false;
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Stop background cycling when Hero scrolls offscreen or tab is hidden
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    io.observe(el);

    const onVis = () => setIsVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    if (prefersReduced || isPaused || !isVisible) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % 3);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused, isVisible]);

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative z-0 bg-white pt-[124px] pb-20 md:pt-[188px] md:pb-32"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center px-5 md:px-16">
        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="max-w-[980px] text-center text-[30px] font-bold leading-[1.24] tracking-[-0.03em] text-[#081740] sm:text-[42px] md:text-[56px] md:leading-[1.18]"
        >
          <span>Creating </span>
          <HighlightPhrase
            text="bold identities,"
            isActive={activeIdx === 0}
            onSelect={() => setActiveIdx(0)}
            reducedMotion={prefersReduced}
          />{" "}
          <br className="hidden sm:inline" />
          <HighlightPhrase
            text="memorable websites,"
            isActive={activeIdx === 1}
            onSelect={() => setActiveIdx(1)}
            reducedMotion={prefersReduced}
          />
          <span> and digital </span>
          <br className="hidden sm:inline" />
          <HighlightPhrase
            text="experiences that stand out."
            isActive={activeIdx === 2}
            onSelect={() => setActiveIdx(2)}
            reducedMotion={prefersReduced}
          />
        </motion.h1>
      </div>
    </section>
  );
}
