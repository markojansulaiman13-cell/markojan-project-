"use client";

import { useEffect, useRef } from "react";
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

  // Auto-pause showreel when scrolled offscreen to save decode/battery
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!v) return;
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative z-10 bg-white">
      {/* Centered Client Logo Strip (Comment #49) */}
      <div className="border-y border-[#E2E5EC] bg-[#F7F7F5]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-8 gap-y-5 px-5 py-7 md:gap-x-16 md:px-16 md:py-8">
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
                className={`${client.cls} w-auto object-contain opacity-85 grayscale transition-all duration-300 hover:scale-105 hover:opacity-100 hover:grayscale-0`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Studio Introduction — Full-Bleed Clean Silent 3D Showreel + Centered Manifesto */}
      <section id="about" className="bg-white pb-12 md:pb-16">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#081740] md:aspect-[16/9] md:max-h-[848px]">
          <video
            ref={videoRef}
            src="/media/showreel-3d-logo.mp4"
            poster="/media/showreel-poster.png"
            autoPlay
            muted
            loop
            playsInline
            aria-label="MARKOJAN PROJECT 3D Metallic Logo Showreel"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Centered 3-Line Manifesto Headline */}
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
