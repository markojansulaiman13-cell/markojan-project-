"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToSection } from "./SmoothScrollProvider";

interface BlogPost {
  id: string;
  date: string;
  title: string;
  image: string;
  excerpt: string;
}

const POSTS: BlogPost[] = [
  {
    id: "automotive-brand-worlds",
    date: "PUBLISHED ON NOV 18, 2026 · BRANDING",
    title: "Designing physical-to-digital brand worlds for automotive leaders",
    image: "/media/blog-01-panaoil.png",
    excerpt:
      "When a lubricant brand extends from social feeds into full car station architecture, consistency in proportion, typography, and color becomes the product itself. Here is how MARKOJAN PROJECT bridges physical workshop signage with crisp digital campaigns.",
  },
  {
    id: "pitstop-architecture",
    date: "PUBLISHED ON NOV 10, 2026 · SPATIAL & RETAIL",
    title: "From retail pitstop architecture to high-impact motorsport identity",
    image: "/media/blog-02-bardahl.png",
    excerpt:
      "Motorsport branding lives in motion — bold high-contrast palettes, modular POS displays, and unmistakable paddock presence. Translating Bardahl's racing DNA into retail outlets demands clarity from 30 meters away and craft up close.",
  },
  {
    id: "kinetic-3d-motion",
    date: "PUBLISHED ON OCT 28, 2026 · 3D & MOTION",
    title: "How kinetic 3D metallic motion elevates modern creative studio sites",
    image: "/media/showreel-poster.png",
    excerpt:
      "A single well-timed 3D showreel paired with disciplined Swiss typography outperforms dozens of noisy animations. We break down our lighting, reflection shaders, and scroll choreography principles for fast-loading creative agency websites.",
  },
];

export function BlogSection() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePost(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="blog"
      className="relative z-10 bg-white py-16 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-3 block text-[11px] font-bold tracking-[0.12em] text-[#0044CC]">
              // BLOG
            </span>
            <h2 className="text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-[#081740] md:text-[48px]">
              Exploring the world
              <br />
              of creative design
            </h2>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("#contact")}
            className="group hidden items-center gap-3 rounded-full bg-[#0044CC] px-7 py-3.5 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-[#081740] hover:text-[#B8FF00] active:scale-95 md:inline-flex"
          >
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
            <span>View More Blog</span>
          </button>
        </div>

        {/* 3-Column Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-3 md:gap-8">
          {POSTS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => setActivePost(post)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActivePost(post);
                }
              }}
              className="group flex cursor-pointer flex-col gap-3.5"
            >
              <div
                data-cursor="blog"
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#E2E5EC] bg-[#F7F7F5]"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <span className="text-[11px] font-semibold tracking-[0.06em] text-[#8E97AB]">
                {post.date}
              </span>

              <h3 className="text-[19px] font-bold leading-[1.35] tracking-[-0.015em] text-[#081740] transition-colors duration-200 group-hover:text-[#0044CC] md:text-[20px]">
                {post.title}
              </h3>
            </motion.article>
          ))}
        </div>

        {/* Mobile Full-Width CTA */}
        <button
          type="button"
          onClick={() => scrollToSection("#contact")}
          className="mt-9 flex w-full items-center justify-center gap-3 rounded-full bg-[#0044CC] py-4 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#081740] hover:text-[#B8FF00] active:scale-[0.98] md:hidden"
        >
          <span>→</span>
          <span>View More Blog</span>
        </button>
      </div>

      {/* Article Preview Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081740]/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-[11px] font-semibold tracking-[0.08em] text-[#0044CC]">
                  {activePost.date}
                </span>
                <button
                  type="button"
                  aria-label="Close article"
                  onClick={() => setActivePost(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E5EC] text-[#081740] transition-colors hover:bg-[#081740] hover:text-[#B8FF00]"
                >
                  ✕
                </button>
              </div>
              <h3 className="mt-2 text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-[#081740] md:text-[28px]">
                {activePost.title}
              </h3>
              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#F7F7F5]">
                <Image
                  src={activePost.image}
                  alt={activePost.title}
                  fill
                  sizes="680px"
                  className="object-cover"
                />
              </div>
              <p className="mt-5 text-[15px] leading-[1.75] text-[#4B556B]">
                {activePost.excerpt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
