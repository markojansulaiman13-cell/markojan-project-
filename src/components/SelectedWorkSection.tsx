"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

interface ProjectItem {
  id: string;
  eyebrow: string;
  meta: string;
  headline: string;
  summary: string;
  statVal: string;
  statLabel: string;
  title: string;
  tags: string[];
  note: string;
  image: string;
  imageAlt: string;
  details: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "panaoil",
    eyebrow: "01 / LUBRICANTS BRAND & DIGITAL CAMPAIGN",
    meta: "CLIENT WORK · 2026",
    headline: "World-class lubricant branding & digital ecosystem.",
    summary:
      "Integrated social campaign, retail workshop architecture, print collateral, and web direction crafted for PanaOIL Indonesia.",
    statVal: "360°",
    statLabel: "Digital, print & retail rollout",
    title: "PanaOIL Indonesia",
    tags: ["Branding", "Digital Campaign", "Retail Identity"],
    note: "www.panaoil.id · Selected Project",
    image: "/media/work-01-panaoil.png",
    imageAlt: "PanaOIL Indonesia brand campaign and mobile ecosystem",
    details:
      "Unified brand visual system spanning high-impact digital social campaigns, workshop signage architecture (Auto Jaya Makmur Abadi Car Station), product brochures, and responsive web storytelling for PanaOIL Indonesia.",
  },
  {
    id: "bardahl",
    eyebrow: "02 / EVENT, RETAIL & POS ACTIVATION",
    meta: "CLIENT WORK · 2026",
    headline: "High-octane motorsport retail & experiential identity.",
    summary:
      "Paddock event tents, pitstop outlet branding, custom display racks, and racing-inspired physical touchpoints for Bardahl Indonesia.",
    statVal: "4+",
    statLabel: "Physical & experiential formats",
    title: "Bardahl Indonesia",
    tags: ["Brand Activation", "3D Spatial", "POS Display"],
    note: "bardahl.co.id · Selected Project",
    image: "/media/work-02-bardahl.jpg",
    imageAlt: "Bardahl Indonesia motorsport paddock tent and brand activation",
    details:
      "Bold yellow-and-black motorsport visual direction brought to life across racing paddock tents, checkerboard benches, retail pitstop workshop facades, and custom product display racks nationwide.",
  },
  {
    id: "solis",
    eyebrow: "03 / AI BRAND & DESIGN ENGINE",
    meta: "CONCEPT · 2026",
    headline: "Spatial identity for autonomous AI workflows.",
    summary:
      "Modular brand language, kinetic 3D system, and real-time web interface crafted from zero to launch.",
    statVal: "3.4×",
    statLabel: "Concept engagement lift",
    title: "Solis Intelligence",
    tags: ["AI Product", "Brand System"],
    note: "Selected client & concept work · MARKOJAN PROJECT",
    image: "/media/work-03-solis.png",
    imageAlt: "Solis Intelligence 3D brand monolith and orbital visual",
    details:
      "Concept exploration combining architectural 3D glass/cobalt geometry, Acid Lime motion accents, and AI-native workflow interfaces designed to make complex autonomous systems feel calm and human.",
  },
];

export function SelectedWorkSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="work"
      className="relative z-10 bg-[#F7F7F5] py-16 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        {/* Sticky Editorial Header (matching reference sticky header feel) */}
        <div className="mb-12 flex flex-col items-start md:mb-16 md:items-center md:text-center lg:sticky lg:top-24 lg:z-0 lg:pb-6">
          <span className="mb-3 text-[11px] font-bold tracking-[0.12em] text-[#0044CC]">
            // SELECTED WORK
          </span>
          <h2 className="text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-[#081740] md:text-[54px]">
            Portfolio of innovation
            <br />
            and digital craft
          </h2>
        </div>

        {/* Unified Solis-Style Editorial Split Showcase Cards */}
        <div className="relative z-10 flex flex-col gap-12 md:gap-16">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col gap-4 md:gap-5"
            >
              {/* Split Showcase Container */}
              <div
                data-cursor="project"
                onClick={() => setSelected(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(project);
                  }
                }}
                className="grid cursor-pointer grid-cols-1 gap-4 rounded-[26px] border border-[#E2E5EC] bg-[#EEF1F7] p-4 shadow-[0_12px_40px_rgba(8,23,64,0.04)] transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(8,23,64,0.1)] md:grid-cols-12 md:gap-6 md:rounded-[34px] md:p-7"
              >
                {/* Left Image Stage with Smooth Zoom */}
                <div className="relative h-[240px] w-full overflow-hidden rounded-[20px] bg-white md:col-span-6 md:h-[460px] md:rounded-[24px]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 620px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Right Midnight Cobalt Panel */}
                <div className="flex flex-col justify-between rounded-[20px] bg-[#081740] p-6 text-white md:col-span-6 md:rounded-[24px] md:p-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-bold tracking-[0.12em] text-[#B8FF00]">
                      {project.eyebrow}
                    </span>
                    <span className="hidden text-[10px] font-medium tracking-[0.08em] text-[#94A3C8] sm:inline">
                      {project.meta}
                    </span>
                  </div>

                  <div className="my-6 flex flex-col gap-3 md:my-0 md:gap-4">
                    <h3 className="text-[24px] font-bold leading-[1.15] tracking-[-0.025em] text-white md:text-[36px]">
                      {project.headline}
                    </h3>
                    <p className="hidden text-[14px] leading-[1.65] text-[#94A3C8] md:block">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[24px] font-black leading-none text-[#B8FF00] md:text-[30px]">
                        {project.statVal}
                      </span>
                      <span className="text-[11px] font-medium text-[#94A3C8]">
                        {project.statLabel}
                      </span>
                    </div>

                    {/* Interactive Circular ↗ Action Button */}
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0044CC] text-[20px] font-bold text-white transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-[#B8FF00] group-hover:text-[#081740] md:h-16 md:w-16 md:text-[24px]"
                    >
                      <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                        ↗
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Metadata Row */}
              <div className="flex flex-col justify-between gap-3 px-1 md:flex-row md:items-center">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="group/title flex flex-col items-start text-left"
                  >
                    <span className="text-[20px] font-bold tracking-[-0.02em] text-[#0044CC] transition-colors duration-200 group-hover/title:text-[#081740] md:text-[26px]">
                      {project.title}
                    </span>
                    <span className="h-[2px] w-28 origin-left scale-x-0 bg-[#0044CC] transition-transform duration-200 group-hover/title:scale-x-100" />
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

                <span className="text-[12px] text-[#8E97AB]">{project.note}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Quick Preview Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081740]/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold tracking-[0.12em] text-[#0044CC]">
                    {selected.eyebrow}
                  </span>
                  <h3 className="mt-1 text-[26px] font-bold tracking-[-0.02em] text-[#081740] md:text-[32px]">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close project preview"
                  onClick={() => setSelected(null)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2E5EC] text-[#081740] transition-colors hover:bg-[#081740] hover:text-[#B8FF00]"
                >
                  ✕
                </button>
              </div>

              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#F7F7F5]">
                <Image
                  src={selected.image}
                  alt={selected.imageAlt}
                  fill
                  sizes="780px"
                  className="object-cover"
                />
              </div>

              <p className="mt-5 text-[15px] leading-[1.7] text-[#4B556B]">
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
