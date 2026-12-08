"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ScrollRevealText } from "./ScrollRevealText";

const RECENT_CLIENTS = [
  { name: "Bardahl", src: "/media/client-bardahl.png", width: 112, height: 85, cls: "h-9 md:h-11" },
  { name: "PanaOIL", src: "/media/client-panaoil.png", width: 130, height: 48, cls: "h-7 md:h-9" },
  { name: "8Infini", src: "/media/client-8infini.png", width: 92, height: 46, cls: "h-6 md:h-8" },
  { name: "Creativision", src: "/media/client-creativision.png", width: 184, height: 27, cls: "h-[18px] md:h-[22px]" },
  { name: "Jejak.in", src: "/media/client-jejakin.png", width: 100, height: 40, cls: "h-6 md:h-8" },
];

export function AboutSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  // Pause offscreen showreel automatically to save decode/battery
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!v) return;
        if (entry.isIntersecting) {
          if (!userPaused) {
            v.play().catch(() => {});
          }
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [userPaused]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      setUserPaused(true);
      v.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative z-10 bg-white">
      {/* Recent Work Client Logo Strip — Clean Static Responsive Layout (Zero Edge Clipping) */}
      <div className="border-y border-[#E2E5EC] bg-[#F7F7F5]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-7 md:flex-row md:items-center md:justify-between md:gap-12 md:px-16 md:py-8">
          <span className="shrink-0 text-[11px] font-bold tracking-[0.12em] text-[#5B657A]">
            RECENT WORK
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 md:justify-end md:gap-x-14">
            {RECENT_CLIENTS.map((client) => (
              <div
                key={client.name}
                className="flex shrink-0 items-center justify-center"
              >
                <Image
                  src={client.src}
                  alt={client.name}
                  width={client.width}
                  height={client.height}
                  priority
                  className={`${client.cls} w-auto object-contain opacity-80 grayscale transition-all duration-300 hover:scale-105 hover:opacity-100 hover:grayscale-0`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Studio Introduction — Full-Bleed 3D Showreel FIRST + Centered Scroll-Reveal Manifesto */}
      <section id="about" className="bg-white pb-12 md:pb-16">
        {/* Full-bleed edge-to-edge 3D Metallic Logo Video Showcase (clean silent loop) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#081740] md:aspect-[16/9] md:max-h-[848px]">
          <video
            ref={videoRef}
            src="/media/showreel-3d-logo.mp4"
            poster="/media/showreel-poster.png"
            autoPlay
            muted
            loop
            playsInline
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="h-full w-full object-cover"
          />

          {/* Bottom-Right Play / Pause Button (44x44px min touch target) */}
          <div className="absolute bottom-4 right-4 md:bottom-7 md:right-8">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#B8FF00] text-[#081740] shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 md:h-14 md:w-14"
            >
              {isPlaying ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="3" y="2.5" width="3.5" height="11" rx="1" />
                  <rect x="9.5" y="2.5" width="3.5" height="11" rx="1" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M4.2 2.4a1 1 0 0 1 1.5-.86l8.2 5.1a1 1 0 0 1 0 1.72l-8.2 5.1A1 1 0 0 1 4.2 12.6V2.4z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Centered 3-Line Manifesto Headline (no banned kicker) */}
        <div className="mx-auto flex max-w-[1440px] flex-col items-center px-5 pt-12 md:px-16 md:pt-20">
          <h2 className="text-center text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[#081740] md:text-[54px]">
            Creative thinking. Digital impact.
          </h2>
          <ScrollRevealText
            text="Bridging design, technology, and creative curiosity into lasting digital products."
            className="mt-3 max-w-[840px] text-center text-[20px] font-bold leading-[1.28] tracking-[-0.025em] md:mt-4 md:text-[40px]"
          />
        </div>
      </section>
    </div>
  );
}
