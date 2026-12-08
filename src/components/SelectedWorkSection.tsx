"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tags: string[];
  note: string;
  image: string;
  imageAlt: string;
  headline: string;
  statVal: string;
  statLabel: string;
  details: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "panaoil",
    index: "01 / LUBRICANTS BRAND & DIGITAL CAMPAIGN",
    title: "PanaOIL Indonesia",
    tags: ["Branding", "Digital Campaign", "Retail Identity"],
    note: "www.panaoil.id",
    image: "/media/work-01-panaoil.png",
    imageAlt: "PanaOIL Indonesia brand campaign and mobile ecosystem",
    headline: "World-class lubricant branding & digital ecosystem.",
    statVal: "360°",
    statLabel: "Digital, print & retail rollout",
    details:
      "Unified brand visual system spanning high-impact digital social campaigns, workshop signage architecture (Auto Jaya Makmur Abadi Car Station), product brochures, and responsive web storytelling for PanaOIL Indonesia.",
  },
  {
    id: "bardahl",
    index: "02 / EVENT, RETAIL & POS ACTIVATION",
    title: "Bardahl Indonesia",
    tags: ["Brand Activation", "3D Spatial", "POS Display"],
    note: "bardahl.co.id",
    image: "/media/work-02-bardahl.jpg",
    imageAlt: "Bardahl Indonesia motorsport paddock tent and brand activation",
    headline: "High-octane motorsport retail & experiential identity.",
    statVal: "4+",
    statLabel: "Physical & experiential formats",
    details:
      "Bold yellow-and-black motorsport visual direction brought to life across racing paddock tents, checkerboard benches, retail pitstop workshop facades, and custom product display racks nationwide.",
  },
  {
    id: "solis",
    index: "03 / AI BRAND & DESIGN ENGINE",
    title: "Solis Intelligence",
    tags: ["AI Product", "Brand System"],
    note: "MARKOJAN PROJECT",
    image: "/media/work-03-solis.png",
    imageAlt: "Solis Intelligence 3D brand monolith and orbital visual",
    headline: "Spatial identity for autonomous AI workflows.",
    statVal: "3.4×",
    statLabel: "Concept engagement lift",
    details:
      "Concept exploration combining architectural 3D glass/cobalt geometry, Acid Lime motion accents, and AI-native workflow interfaces designed to make complex autonomous systems feel calm and human.",
  },
];

interface StickyProjectCardProps {
  project: ProjectItem;
  idx: number;
  total: number;
  containerProgress: MotionValue<number>;
  reducedMotion: boolean;
  onOpen: (project: ProjectItem, trigger: HTMLButtonElement) => void;
}

function StickyProjectCard({
  project,
  idx,
  total,
  containerProgress,
  reducedMotion,
  onOpen,
}: StickyProjectCardProps) {
  // UXfolio sticky-stacking card curve (from Screen Recording Reff 2.mov):
  // As subsequent cards scroll up over this pinned card, gently scale it back
  // (e.g. 1 -> 0.94) so each earlier card peeks cleanly behind the active card.
  const targetScale = 1 - (total - 1 - idx) * 0.035;
  const rangeStart = idx / total;
  const scale = useTransform(containerProgress, [rangeStart, 1], [1, targetScale]);
  const dimOpacity = useTransform(
    containerProgress,
    [rangeStart, Math.min(1, rangeStart + 0.35)],
    [0, idx < total - 1 ? 0.06 : 0]
  );

  // Progressive sticky top offset so earlier cards remain visibly stacked above
  const stickyTopDesktop = 96 + idx * 30;
  const stickyTopMobile = 78 + idx * 18;

  return (
    <div
      className="sticky pb-8 md:pb-12"
      style={{
        top: `clamp(${stickyTopMobile}px, 8vh, ${stickyTopDesktop}px)`,
        zIndex: idx + 1,
      }}
    >
      <motion.article
        style={reducedMotion ? undefined : { scale, transformOrigin: "top center" }}
        className="relative mx-auto w-full max-w-[1020px] overflow-hidden rounded-[22px] border border-[#E2E5EC] bg-white p-4 shadow-[0_14px_38px_rgba(8,23,64,0.07)] md:rounded-[28px] md:p-6"
      >
        {/* Subtle depth tint as card recedes behind incoming sticky card */}
        {!reducedMotion && idx < total - 1 && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 z-20 bg-[#081740]"
          />
        )}

        {/* Top Project Metadata Row */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 md:mb-5">
          <div className="flex flex-wrap items-center gap-2.5 md:gap-3">
            <button
              type="button"
              onClick={(e) => onOpen(project, e.currentTarget)}
              className="group/title flex flex-col items-start text-left"
            >
              <span className="text-[19px] font-bold tracking-[-0.02em] text-[#0044CC] transition-colors duration-200 group-hover/title:text-[#081740] md:text-[24px]">
                {project.title}
              </span>
              <span className="h-[2px] w-full origin-left scale-x-0 bg-[#0044CC] transition-transform duration-200 group-hover/title:scale-x-100" />
            </button>

            <div className="hidden flex-wrap items-center gap-2 sm:flex">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#E2E5EC] bg-white px-3 py-1 text-[12px] font-medium text-[#4B556B]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <span className="text-[12px] font-medium text-[#5B657A]">
            {project.note}
          </span>
        </div>

        {/* Full-Width Rounded Visual Stage */}
        <button
          type="button"
          data-cursor="project"
          onClick={(e) => onOpen(project, e.currentTarget)}
          aria-label={`Open case study: ${project.title}`}
          className="group relative block h-[240px] w-full cursor-pointer overflow-hidden rounded-[16px] bg-[#EEF1F7] text-left sm:h-[340px] md:h-[500px] md:rounded-[20px]"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 972px"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />

          {/* Floating View Indicator */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#0044CC] text-[18px] font-bold text-white shadow-lg transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:bg-[#B8FF00] group-hover:text-[#081740] md:bottom-6 md:right-6 md:h-12 md:w-12"
          >
            ↗
          </span>
        </button>
      </motion.article>
    </div>
  );
}

export function SelectedWorkSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (!selected) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lastTriggerRef.current?.focus();
    };
  }, [selected]);

  const handleOpen = (project: ProjectItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelected(project);
  };

  return (
    <section
      id="work"
      aria-label="Selected Work"
      className="relative z-10 bg-white py-16 md:py-24"
    >
      <div ref={stackRef} className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="flex flex-col gap-6 md:gap-10">
          {PROJECTS.map((project, idx) => (
            <StickyProjectCard
              key={project.id}
              project={project}
              idx={idx}
              total={PROJECTS.length}
              containerProgress={scrollYProgress}
              reducedMotion={prefersReduced}
              onOpen={handleOpen}
            />
          ))}
        </div>
      </div>

      {/* Case Study Quick Preview Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081740]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[820px] overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.12em] text-[#0044CC]">
                    {selected.index}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-[24px] font-bold tracking-[-0.02em] text-[#081740] md:text-[32px]"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close project preview"
                  onClick={() => setSelected(null)}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E2E5EC] text-[#081740] transition-colors hover:bg-[#081740] hover:text-[#B8FF00]"
                >
                  ✕
                </button>
              </div>

              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#EEF1F7]">
                <Image
                  src={selected.image}
                  alt={selected.imageAlt}
                  fill
                  sizes="820px"
                  className="object-cover"
                />
              </div>

              <p className="mt-5 text-[16px] font-semibold text-[#081740]">
                {selected.headline}
              </p>
              <p className="mt-2 text-[15px] leading-[1.7] text-[#4B556B]">
                {selected.details}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E5EC] pt-5">
                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F7F7F5] px-3.5 py-1 text-[12px] font-medium text-[#081740]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-[12px] font-semibold text-[#0044CC]">
                  {selected.statVal} · {selected.statLabel}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
