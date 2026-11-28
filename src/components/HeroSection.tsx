"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { scrollToSection } from "./SmoothScrollProvider";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  // Layered sticky curtain scroll behavior:
  // As the user scrolls past Hero, the sticky Hero subtly scales down & dims
  // while the Partner Strip + // ABOUT curtain slides up over it.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.955]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9, 1], [1, 0.72, 0.45]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative z-0 bg-[#F7F7F5] pt-[84px] pb-12 md:pt-[118px] md:pb-16 lg:sticky lg:top-0"
    >
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { scale: heroScale, opacity: heroOpacity, y: heroY }
        }
        className="mx-auto max-w-[1440px] px-5 md:px-16 will-change-transform"
      >
        {/* MOBILE LAYOUT (< md) */}
        <div className="flex flex-col gap-5 md:hidden">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#081740] px-3.5 py-1.5">
            <span className="animate-live-dot h-2 w-2 rounded-full bg-[#B8FF00]" />
            <span className="text-[10px] font-semibold tracking-[0.12em] text-white">
              ONE MIND · ENDLESS IDEAS
            </span>
          </div>

          <div className="flex items-start gap-2">
            <h1 className="text-[52px] font-black leading-[0.95] tracking-[-0.04em] text-[#081740]">
              MARKOJAN
            </h1>
            <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B8FF00] text-[13px] font-bold text-[#081740]">
              ©
            </span>
          </div>

          <div className="relative h-[320px] w-full overflow-hidden rounded-[20px] border border-[#E2E5EC] bg-white">
            <Image
              src="/media/hero-portrait.png"
              alt="Ojan — Founder of MARKOJAN PROJECT"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 350px"
              className="object-cover object-top"
            />
          </div>

          <p className="text-[15px] leading-[1.55] text-[#081740]">
            Creating bold identities, memorable websites, and digital experiences
            that stand out.
          </p>

          <button
            type="button"
            onClick={() => scrollToSection("#contact")}
            className="flex w-full items-center justify-center gap-3 rounded-full bg-[#0044CC] py-3.5 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#081740] hover:text-[#B8FF00] active:scale-[0.98]"
          >
            <span>Get In Touch</span>
            <span>→</span>
          </button>

          <p className="text-center text-[11px] font-medium tracking-[0.1em] text-[#4B556B]">
            EST. 2025 · JAKARTA · GLOBAL REACH
          </p>
        </div>

        {/* DESKTOP LAYOUT (md+) */}
        <div className="hidden flex-col gap-12 md:flex">
          {/* Asymmetric Editorial Top Row */}
          <div className="flex items-start justify-between gap-12">
            {/* Left Portrait Column */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-[290px] shrink-0 flex-col gap-4"
            >
              <div className="group relative h-[290px] w-[290px] overflow-hidden rounded-[20px] border border-[#E2E5EC] bg-white">
                <Image
                  src="/media/hero-portrait.png"
                  alt="Ojan — Founder of MARKOJAN PROJECT"
                  fill
                  priority
                  sizes="290px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="text-[15px] leading-[1.45] text-[#081740]">
                For brands that demand strategy, beauty, and sharp purpose.
              </p>
            </motion.div>

            {/* Right Studio Intro Column */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-16 flex max-w-[540px] flex-col items-start gap-6"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#081740] px-4 py-1.5">
                <span className="animate-live-dot h-2 w-2 rounded-full bg-[#B8FF00]" />
                <span className="text-[11px] font-semibold tracking-[0.1em] text-white">
                  ONE MIND · ENDLESS IDEAS · Q2 2026
                </span>
              </div>

              <p className="text-[18px] font-medium leading-[1.48] tracking-[0.02em] text-[#081740]">
                CREATING BOLD IDENTITIES, MEMORABLE WEBSITES, AND DIGITAL
                EXPERIENCES THAT STAND OUT.
              </p>

              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => scrollToSection("#contact")}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0044CC] px-7 py-3.5 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-[#081740] hover:text-[#B8FF00] active:scale-95"
                >
                  <span>Get In Touch</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("#work")}
                  className="group flex flex-col items-start gap-1 py-1 text-[14px] font-medium text-[#081740] transition-colors duration-200 hover:text-[#0044CC]"
                >
                  <span className="flex items-center gap-2.5">
                    <span>Selected Work</span>
                    <span className="inline-block transition-transform duration-200 group-hover:translate-y-0.5">
                      ↓
                    </span>
                  </span>
                  <span className="h-[1.5px] w-full bg-[#081740] transition-colors duration-200 group-hover:bg-[#0044CC]" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Oversized Display Wordmark Row */}
          <div className="flex items-end justify-between gap-8 pt-2">
            <div className="flex flex-col gap-1 pb-3">
              <span className="text-[11px] font-bold tracking-[0.08em] text-[#0044CC]">
                ONE MIND. ENDLESS IDEAS.
              </span>
              <span className="text-[11px] font-medium tracking-[0.08em] text-[#4B556B]">
                EST. 2025 · JAKARTA · GLOBAL REACH
              </span>
            </div>

            <div className="overflow-hidden">
              <motion.div
                initial={prefersReduced ? false : { y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-start gap-3"
              >
                <h1 className="text-[clamp(86px,10.5vw,152px)] font-black leading-[0.86] tracking-[-0.045em] text-[#081740] select-none">
                  MARKOJAN
                </h1>
                <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B8FF00] text-[18px] font-bold text-[#081740]">
                  ©
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
