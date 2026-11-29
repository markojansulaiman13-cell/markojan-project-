"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ScrollRevealText } from "./ScrollRevealText";

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  badge: string;
  description: string;
  image: string;
  accentBadge?: boolean;
}

const SERVICES: ServiceItem[] = [
  {
    id: "dev",
    num: "01",
    title: "Creative Development",
    badge: "01 / CREATIVE DEVELOPMENT · 3D VISUAL",
    description:
      "Motion-driven frontends, interactive WebGL storytelling, and crisp production code engineered for speed.",
    image: "/media/service-01-dev.png",
  },
  {
    id: "branding",
    num: "02",
    title: "Branding",
    badge: "02 / BRANDING & IDENTITY · 3D VISUAL",
    description:
      "Distinctive visual identities, typography systems, and cohesive brand worlds built to command attention.",
    image: "/media/service-02-branding.png",
  },
  {
    id: "experiences",
    num: "03",
    title: "Digital Experiences",
    badge: "03 / DIGITAL EXPERIENCES · 3D VISUAL",
    description:
      "Flagship marketing sites, spatial interfaces, and editorial product journeys with tactile micro-interactions.",
    image: "/media/service-03-experiences.png",
  },
  {
    id: "ai",
    num: "04",
    title: "AI Product Intelligent",
    badge: "04 / AI PRODUCT INTELLIGENT · 3D VISUAL",
    description:
      "Intelligent agent interfaces, multimodal workflows, and AI-native product UX designed for real human clarity.",
    image: "/media/service-04-ai.png",
    accentBadge: true,
  },
];

export function ServicesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SERVICES[activeIdx];
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Smooth cursor-proximity zoom animation on the Service Visual Stage
  const rawScale = useMotionValue(1);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const zoomScale = useSpring(rawScale, { stiffness: 170, damping: 24, mass: 0.6 });
  const shiftX = useSpring(rawX, { stiffness: 150, damping: 24, mass: 0.6 });
  const shiftY = useSpring(rawY, { stiffness: 150, damping: 24, mass: 0.6 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (!finePointer) return;

    const PROXIMITY_RADIUS = 220;

    const handlePointerMove = (e: PointerEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();

      // Distance from pointer to nearest edge of the card (0 when inside)
      const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
      const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
      const dist = Math.hypot(dx, dy);

      if (dist < PROXIMITY_RADIUS) {
        const proximity = 1 - dist / PROXIMITY_RADIUS; // 0 at edge of radius -> 1 inside card
        rawScale.set(1 + proximity * 0.1);

        // Subtle magnetic parallax toward cursor
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width / 2)));
        const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height / 2)));
        rawX.set(nx * 10 * proximity);
        rawY.set(ny * 10 * proximity);
      } else {
        rawScale.set(1);
        rawX.set(0);
        rawY.set(0);
      }
    };

    const handleLeave = () => {
      rawScale.set(1);
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, [prefersReduced, rawScale, rawX, rawY]);

  return (
    <section
      id="services"
      className="relative z-10 bg-white py-16 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#E2E5EC] pb-10 md:flex-row md:items-start md:pb-14">
          <span className="text-[11px] font-bold tracking-[0.12em] text-[#0044CC]">
            // SERVICES &amp; EXPERTISE
          </span>
          <ScrollRevealText
            text="In every engagement, we unite creative clarity, modern engineering, and AI intelligence to build products that endure."
            className="max-w-[728px] text-[26px] font-bold leading-[1.2] tracking-[-0.025em] md:text-[38px]"
          />
        </div>

        {/* Interactive Stage + List */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-16 lg:grid-cols-[520px_1fr] lg:gap-16">
          {/* Left Chrome 3D Visual Stage with Cursor-Proximity Zoom */}
          <div
            ref={stageRef}
            className="relative h-[320px] w-full overflow-hidden rounded-[22px] border border-[#2A2C34] bg-[#141518] md:h-[580px] md:rounded-[28px]"
          >
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : { scale: zoomScale, x: shiftX, y: shiftY }
              }
              className="h-full w-full will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Active Pill Badge */}
            <div className="absolute bottom-5 left-5 z-10">
              <div
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[10px] font-semibold tracking-[0.08em] backdrop-blur-md transition-colors duration-300 ${
                  current.accentBadge
                    ? "bg-[#B8FF00] text-[#081740]"
                    : "bg-[#081740]/90 text-white"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    current.accentBadge ? "bg-[#081740]" : "bg-[#B8FF00]"
                  }`}
                />
                <span>{current.badge}</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Category List */}
          <div className="flex flex-col" role="tablist" aria-label="Services">
            {SERVICES.map((svc, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="group relative flex flex-col items-start py-5 text-left transition-colors focus:outline-none md:py-7"
                >
                  <div
                    className={`flex items-start gap-2.5 transition-transform duration-300 ease-out ${
                      isActive
                        ? "translate-x-2 text-[#081740]"
                        : "text-[#98A0B3] group-hover:translate-x-1 group-hover:text-[#081740]/70"
                    }`}
                  >
                    <span className="text-[28px] font-bold leading-[1.08] tracking-[-0.03em] md:text-[52px]">
                      {svc.title}
                    </span>
                    <span
                      className={`mt-1 text-[13px] font-bold tracking-wider md:text-[18px] ${
                        isActive ? "text-[#081740]" : "text-[#98A0B3]"
                      }`}
                    >
                      {svc.num}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-[540px] overflow-hidden pl-2 text-[14px] leading-[1.6] text-[#4B556B] md:text-[15px]"
                      >
                        {svc.description}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Hairline + Active Cobalt Progress Bar */}
                  <div className="relative mt-5 h-[1.5px] w-full bg-[#E2E5EC] md:mt-7">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: isActive ? 1 : 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-y-0 left-0 w-[45%] origin-left bg-[#0044CC]"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
