"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ScrollRevealText } from "./ScrollRevealText";
import { scrollToSection } from "./SmoothScrollProvider";

const RECENT_CLIENTS = [
  { name: "Bardahl", src: "/media/client-bardahl.png", width: 112, height: 85, cls: "h-10 md:h-11" },
  { name: "PanaOIL", src: "/media/client-panaoil.png", width: 130, height: 48, cls: "h-8 md:h-9" },
  { name: "8Infini", src: "/media/client-8infini.png", width: 92, height: 46, cls: "h-7 md:h-8" },
  { name: "Creativision", src: "/media/client-creativision.png", width: 184, height: 27, cls: "h-5 md:h-[22px]" },
  { name: "Jejak.in", src: "/media/client-jejakin.png", width: 100, height: 40, cls: "h-7 md:h-8" },
];

export function AboutSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  return (
    <div className="relative z-10 bg-[#F7F7F5] shadow-[0_-24px_60px_rgba(8,23,64,0.06)]">
      {/* Recent Work Client Logo Strip — Top Edge of the Curtain */}
      <div className="border-y border-[#E2E5EC] bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-6 md:flex-row md:items-center md:justify-between md:gap-12 md:px-16 md:py-7">
          <div className="shrink-0 text-[11px] font-bold leading-[1.5] tracking-[0.12em] text-[#4B556B] md:w-[150px]">
            RECENT WORK
          </div>
          <div className="marquee-pause-hover relative flex-1 overflow-hidden">
            <div className="animate-marquee-partners items-center">
              {[0, 1].map((loop) => (
                <div
                  key={loop}
                  className="flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16"
                  aria-hidden={loop === 1}
                >
                  {RECENT_CLIENTS.map((client) => (
                    <div
                      key={`${loop}-${client.name}`}
                      className="flex shrink-0 items-center justify-center"
                    >
                      <Image
                        src={client.src}
                        alt={client.name}
                        width={client.width}
                        height={client.height}
                        className={`${client.cls} w-auto object-contain grayscale opacity-70 transition-all duration-300 hover:scale-105 hover:grayscale-0 hover:opacity-100`}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* // ABOUT Section */}
      <section
        id="about"
        className="mx-auto flex max-w-[1440px] flex-col items-center px-5 py-16 md:px-16 md:py-28"
      >
        <span className="mb-4 text-[11px] font-bold tracking-[0.12em] text-[#0044CC]">
          // ABOUT
        </span>

        <ScrollRevealText
          text="Creative thinking. Digital impact. Bridging design, technology, and creative curiosity into lasting digital products."
          className="max-w-[920px] text-center text-[30px] font-bold leading-[1.15] tracking-[-0.03em] md:text-[52px]"
        />

        {/* 16:9 3D Metallic Logo Video Showcase */}
        <div className="group relative mt-10 aspect-video w-full max-w-[840px] overflow-hidden rounded-[22px] bg-[#081740] shadow-[0_24px_64px_rgba(8,23,64,0.16)] md:mt-14 md:rounded-[28px]">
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

          {/* Subtle vignette for control legibility */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#081740]/25 via-transparent to-[#081740]/45" />

          {/* Top Showreel Pill */}
          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#081740]/85 px-3.5 py-1.5 backdrop-blur-md md:left-6 md:top-6">
            <span className="animate-live-dot h-2 w-2 rounded-full bg-[#B8FF00]" />
            <span className="text-[10px] font-semibold tracking-[0.1em] text-white">
              SHOWREEL · 3D METALLIC LOGO (1080P)
            </span>
          </div>

          {/* Bottom Controls */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between md:bottom-6 md:left-6 md:right-6">
            <button
              type="button"
              onClick={toggleMute}
              className="rounded-full bg-[#081740]/85 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.08em] text-white/90 backdrop-blur-md transition-colors hover:bg-[#081740] hover:text-[#B8FF00]"
            >
              {isMuted ? "VIDEO ASSET · MUTED LOOP" : "VIDEO ASSET · SOUND ON"}
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause showreel" : "Play showreel"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B8FF00] text-[#081740] shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95 md:h-13 md:w-13"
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

        <p className="mt-8 max-w-[600px] text-center text-[14px] leading-[1.7] text-[#4B556B] md:mt-10 md:text-[16px]">
          I live in Jakarta — bridging design, technology, and creative
          curiosity to craft digital products that solve real problems and leave
          a lasting impression.
        </p>

        <button
          type="button"
          onClick={() => scrollToSection("#services")}
          className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#0044CC] px-8 py-4 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-[#081740] hover:text-[#B8FF00] active:scale-95 md:w-auto"
        >
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
          <span>Explore Capabilities</span>
        </button>
      </section>
    </div>
  );
}
