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

  return (
    <section
      id="gallery"
      aria-label="Visual Showcase Gallery"
      className="relative z-10 bg-white pb-16 pt-4 md:pb-24 md:pt-8"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        {/* 2x3 Square Grid on Mobile, 1x6 Row on Desktop (Bug #51 fixed: explicit aspect-square on inner surface + outer hover:z-30) */}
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
              className="group relative block w-full cursor-pointer rounded-[16px] text-left hover:z-30 focus-visible:z-30"
            >
              {/* Explicit aspect-square on motion.div prevents 0px collapse inside <button> & keeps hit target rock-solid */}
              <motion.div
                whileHover={
                  prefersReduced
                    ? undefined
                    : { scale: 1.08, rotate: -10 }
                }
                whileTap={
                  prefersReduced ? undefined : { scale: 0.98, rotate: -4 }
                }
                transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                className="relative aspect-square w-full overflow-hidden rounded-[14px] border border-[#E2E5EC] bg-[#EEF1F7] transition-[border-color,box-shadow] duration-300 group-hover:border-[#0044CC] group-hover:shadow-[0_18px_36px_rgba(8,23,64,0.18)] md:rounded-[16px]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 48vw, (max-width: 768px) 32vw, 220px"
                  className="object-cover"
                />
              </motion.div>
            </button>
          ))}
        </div>
      </div>

      {/* Expanded Full-Page Image Lightbox Modal (White Canvas + Top-Right Stage Exit Button — Comment #50) */}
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
            className="fixed inset-0 z-50 flex flex-col justify-between bg-white/98 p-5 text-[#081740] backdrop-blur-md md:p-10"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-[1312px] items-center justify-between gap-4"
            >
              <span className="text-[12px] font-semibold tracking-[0.1em] text-[#5B657A]">
                MARKOJAN PROJECT · EXPANDED IMAGE PREVIEW · 0{activeIndex + 1} /
                0{GALLERY_ITEMS.length}
              </span>
            </div>

            {/* Large Expanded Image Stage with Top-Right Exit (✕) Button */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto my-4 flex w-full max-w-[1080px] flex-1 items-center justify-center"
            >
              <motion.div
                key={activeItem.id}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.93, rotate: -2 }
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
                className="relative aspect-[16/10] max-h-[70vh] w-full overflow-hidden rounded-[20px] border border-[#E2E5EC] bg-[#EEF1F7] shadow-[0_24px_64px_rgba(8,23,64,0.12)] md:rounded-[24px]"
              >
                <Image
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 1080px"
                  className="object-cover"
                />

                {/* Top-Right Exit Button (44x44px — Comment #50) */}
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close expanded image preview"
                  onClick={() => setActiveIndex(null)}
                  className="absolute right-3.5 top-3.5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#081740] text-[16px] font-bold text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#0044CC] active:scale-95 md:right-5 md:top-5"
                >
                  ✕
                </button>
              </motion.div>
            </div>

            {/* Bottom Caption Row */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-[1312px] items-center justify-between gap-4"
            >
              <div>
                <p className="text-[11px] font-semibold tracking-[0.1em] text-[#0044CC]">
                  {activeItem.category}
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="mt-0.5 text-[14px] font-semibold text-[#081740] md:text-[16px]"
                >
                  {activeItem.title}
                </h3>
              </div>
              <span className="hidden text-[12px] text-[#5B657A] sm:inline">
                Use ← / → or Esc to close
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
