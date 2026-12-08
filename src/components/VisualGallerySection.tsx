"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "panaoil-ecosystem",
    title: "PanaOIL Indonesia — Digital & Print Campaign",
    category: "BRANDING · CAMPAIGN",
    image: "/media/work-01-panaoil.png",
    alt: "PanaOIL Indonesia mobile and print brand campaign visual",
  },
  {
    id: "bardahl-paddock",
    title: "Bardahl Indonesia — Motorsport Paddock Tent",
    category: "EVENT · SPATIAL",
    image: "/media/work-02-bardahl.jpg",
    alt: "Bardahl Indonesia yellow and black motorsport paddock activation",
  },
  {
    id: "panaoil-station",
    title: "PanaOIL — Retail Workshop Architecture",
    category: "RETAIL IDENTITY",
    image: "/media/blog-01-panaoil.png",
    alt: "PanaOIL Indonesia car station facade and workshop signage",
  },
  {
    id: "bardahl-pitstop",
    title: "Bardahl — Pitstop Outlet & POS Experience",
    category: "SPATIAL · POS",
    image: "/media/blog-02-bardahl.png",
    alt: "Bardahl Indonesia pitstop workshop retail signage",
  },
  {
    id: "solis-monolith",
    title: "Solis Intelligence — 3D Brand Monolith",
    category: "AI PRODUCT · 3D",
    image: "/media/work-03-solis.png",
    alt: "Solis Intelligence cobalt and lime 3D orbital brand visual",
  },
  {
    id: "markojan-metallic",
    title: "MARKOJAN — Kinetic 3D Metallic Identity",
    category: "3D · MOTION",
    image: "/media/showreel-poster.png",
    alt: "MARKOJAN metallic 3D studio monogram render",
  },
];

export function VisualGallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    // Move keyboard focus into dialog and restore on close
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lastTriggerRef.current?.focus();
    };
  }, [activeIndex]);

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
    );
  };

  return (
    <section
      id="gallery"
      aria-label="Visual Showcase Gallery"
      className="relative z-10 bg-white pb-16 pt-4 md:pb-24 md:pt-8"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        {/* 2x3 Square Grid on Mobile, 1x6 Row on Desktop */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-6 md:gap-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget;
                setActiveIndex(idx);
              }}
              aria-label={`Open larger view: ${item.title}`}
              className="group relative aspect-square w-full cursor-pointer rounded-[16px] text-left focus-visible:z-20"
            >
              {/* Inner surface carries zoom + rotate(-10deg) so outer hit target never flickers */}
              <span
                className={`relative block h-full w-full overflow-hidden rounded-[14px] border border-[#E2E5EC] bg-[#EEF1F7] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:rounded-[16px] ${
                  prefersReduced
                    ? "group-hover:border-[#0044CC] group-hover:shadow-[0_12px_28px_rgba(8,23,64,0.12)]"
                    : "group-hover:z-20 group-hover:scale-[1.08] group-hover:-rotate-[10deg] group-hover:border-[#0044CC] group-hover:shadow-[0_18px_36px_rgba(8,23,64,0.18)]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 220px"
                  className="object-cover"
                />

                {/* Subtle Expand Indicator Badge */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 left-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E5EC] bg-white/95 text-[14px] font-bold text-[#081740] shadow-sm transition-colors duration-200 group-hover:border-[#0044CC] group-hover:bg-[#0044CC] group-hover:text-white"
                >
                  ↗
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Expanded Full-Page Image Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#081740]/95 p-5 text-white backdrop-blur-md md:p-10"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-[1312px] items-center justify-between gap-4"
            >
              <span className="text-[12px] font-semibold tracking-[0.1em] text-[#A6B1C9]">
                MARKOJAN PROJECT · GALLERY · 0{activeIndex + 1} / 0
                {GALLERY_ITEMS.length}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close expanded image preview"
                onClick={() => setActiveIndex(null)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#B8FF00] bg-[#13265A] text-[16px] font-bold text-white transition-colors duration-200 hover:bg-[#B8FF00] hover:text-[#081740]"
              >
                ✕
              </button>
            </div>

            {/* Large Expanded Image Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto my-4 flex w-full max-w-[1120px] flex-1 items-center justify-center"
            >
              <motion.div
                key={activeItem.id}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.92, rotate: -2 }
                }
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1, rotate: 0 }
                }
                exit={
                  prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
                }
                transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                className="relative aspect-[16/10] max-h-[68vh] w-full overflow-hidden rounded-[20px] border border-[#283B73] bg-[#EEF1F7] shadow-2xl md:rounded-[24px]"
              >
                <Image
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 1120px"
                  className="object-cover"
                />
              </motion.div>
            </div>

            {/* Bottom Caption & Prev/Next Controls (44x44px min targets) */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-[1312px] flex-wrap items-center justify-between gap-4"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.1em] text-[#B8FF00]">
                  {activeItem.category}
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="mt-0.5 text-[15px] font-semibold text-white md:text-[18px]"
                >
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={showPrev}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#13265A] text-[16px] font-bold text-white transition-colors duration-200 hover:bg-[#0044CC]"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={showNext}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B8FF00] text-[16px] font-bold text-[#081740] transition-colors duration-200 hover:bg-white"
                >
                  →
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
