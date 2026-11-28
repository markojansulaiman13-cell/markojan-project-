"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [mode, setMode] = useState<"hidden" | "project" | "blog">("hidden");
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);
  const x = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const y = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX - 42);
      mouseY.set(e.clientY - 42);

      const target = e.target as HTMLElement | null;
      const trigger = target?.closest<HTMLElement>("[data-cursor]");
      const cursorType = trigger?.dataset.cursor;
      if (cursorType === "project") setMode("project");
      else if (cursorType === "blog") setMode("blog");
      else setMode("hidden");
    };

    const onLeaveWindow = () => setMode("hidden");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeaveWindow);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isVisible = mode !== "hidden";
  const isLime = mode === "project";

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: isVisible ? 1 : 0,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none fixed left-0 top-0 z-50 flex h-[84px] w-[84px] items-center justify-center rounded-full shadow-2xl ${
        isLime
          ? "bg-[#B8FF00] text-[#081740]"
          : "bg-[#0044CC] text-white"
      }`}
    >
      <span className="text-[28px] font-bold leading-none">↗</span>
    </motion.div>
  );
}
