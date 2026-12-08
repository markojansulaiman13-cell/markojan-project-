"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

function Word({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.58, 1]);
  return (
    <span className="relative mr-[0.26em] inline-block">
      <span className="text-[#68738A]" aria-hidden="true">
        {word}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute left-0 top-0 text-[#081740]"
      >
        {word}
      </motion.span>
    </span>
  );
}

export function ScrollRevealText({
  text,
  className = "",
}: ScrollRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 86%", "center 46%"],
  });

  if (prefersReduced) {
    return <p className={`text-[#081740] ${className}`}>{text}</p>;
  }

  const words = text.split(" ");

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.08);
        return (
          <Word
            key={`${word}-${idx}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
          />
        );
      })}
    </p>
  );
}
