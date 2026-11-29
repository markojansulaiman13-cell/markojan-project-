"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToSection } from "./SmoothScrollProvider";

const SOCIALS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/fauzan-sulaiman-21b610229/",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h4v12H3V9Zm7 0h3.8v1.65h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95V21h-4V9Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/markojan13/",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Behance",
    href: "https://www.behance.net/markojan",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M8.84 10.89c1.21-.44 1.87-1.35 1.87-2.61 0-2.05-1.56-3.03-3.98-3.03H1.5v13.5h5.52c2.77 0 4.46-1.33 4.46-3.79 0-1.76-.88-3.03-2.64-3.47v-.6ZM4.3 7.45h2.08c1.05 0 1.72.42 1.72 1.32 0 .93-.63 1.39-1.69 1.39H4.3V7.45Zm2.34 9.09H4.3v-3.13h2.39c1.28 0 2.02.53 2.02 1.59 0 1.07-.75 1.54-2.07 1.54ZM15.17 6.32h5.35v1.45h-5.35V6.32Zm2.74 2.41c-3.07 0-5.13 2.18-5.13 5.19 0 3.16 2.03 5.14 5.2 5.14 2.38 0 4.13-1.15 4.74-3.18h-2.46c-.38.75-1.14 1.18-2.2 1.18-1.56 0-2.55-.86-2.67-2.46h7.52c.06-.34.09-.77.09-1.13 0-2.85-1.85-4.74-5.09-4.74Zm-2.48 4.11c.2-1.35 1.06-2.16 2.45-2.16 1.37 0 2.24.79 2.38 2.16h-4.83Z" />
      </svg>
    ),
  },
  {
    name: "Threads",
    href: "https://www.threads.com/@markojan13",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12a7 7 0 1 0-3.2 5.9" />
        <path d="M15.5 11.5c0-2.5-1.5-4-3.6-4-1.8 0-3 1-3.3 2.3" />
        <path d="M15.5 11.5c0 2.7-1.4 4.3-3.6 4.3-1.6 0-2.9-.9-2.9-2.3 0-1.3 1.1-2.2 2.8-2.2 1.4 0 2.6.4 3.7 1.2 1.1.8 1.8 2 1.8 3.4" />
      </svg>
    ),
  },
];

const NAV_ITEMS = [
  { label: "HOME", href: "#top" },
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "SELECTED WORK", href: "#work" },
  { label: "BLOG", href: "#blog" },
];

const DISCIPLINES = [
  "CREATIVE DEV",
  "BRANDING",
  "DIGITAL EXPERIENCES",
  "AI PRODUCT INTELLIGENT",
];

export function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3500);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("markojansulaiman13@gmail.com");
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2400);
    } catch {
      window.location.href = "mailto:markojansulaiman13@gmail.com";
    }
  };

  return (
    <footer id="contact" className="relative z-10">
      {/* MOBILE DARK FOOTER (< md) */}
      <div className="bg-[#081740] px-5 pb-10 pt-14 text-white md:hidden">
        <span className="text-[11px] font-bold tracking-[0.12em] text-[#B8FF00]">
          // START A PROJECT
        </span>
        <h2 className="mt-3 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-white">
          Let&apos;s build something unforgettable.
        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-7 flex items-center justify-between rounded-full border border-white/15 bg-white/5 py-1.5 pl-5 pr-1.5"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={subscribed ? "Thanks — we'll be in touch!" : "Email Address"}
            aria-label="Email Address"
            className="w-full bg-transparent text-[14px] text-white placeholder-[#8E97AB] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send email"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B8FF00] text-[16px] font-bold text-[#081740] transition-transform active:scale-95"
          >
            ↗
          </button>
        </form>

        {/* Social Vector Circles */}
        <div className="mt-6 flex items-center gap-3">
          {SOCIALS.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.name}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#13265A] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B8FF00] hover:text-[#081740]"
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Links & Contact */}
        <div className="mt-9 grid grid-cols-2 gap-6 text-[12px] tracking-[0.06em] text-[#A6B1C9]">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToSection(item.href)}
                className="w-fit text-left transition-colors hover:text-[#B8FF00]"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex flex-col items-end gap-3 text-right">
            <span>JAKARTA · REMOTE</span>
            <button
              type="button"
              onClick={copyEmail}
              className="break-all text-right text-white transition-colors hover:text-[#B8FF00]"
            >
              MARKOJANSULAIMAN13@GMAIL.COM
            </button>
            <span className="text-[#B8FF00]">AVAILABLE Q2 2026</span>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <div className="flex items-center justify-between gap-3">
            <Image
              src="/media/logo-white.png"
              alt="MARKOJAN"
              width={48}
              height={30}
              className="h-7 w-auto"
            />
            <span className="text-[40px] font-black leading-none tracking-[-0.04em] text-white">
              MARKOJAN
            </span>
          </div>
          <p className="mt-5 text-[11px] text-[#8E97AB]">
            © 2026 MARKOJAN PROJECT. One mind. Endless ideas.
          </p>
        </div>
      </div>

      {/* DESKTOP EDITORIAL FOOTER (md+) */}
      <div className="hidden bg-white md:block">
        <div className="mx-auto max-w-[1440px] px-16 pb-12 pt-16">
          {/* 4-Column Row */}
          <div className="grid grid-cols-12 gap-10">
            {/* Newsletter & Socials */}
            <div className="col-span-5 flex flex-col gap-5">
              <h3 className="text-[16px] font-bold text-[#081740]">
                Start a Conversation
              </h3>

              <form
                onSubmit={handleSubmit}
                className="flex max-w-[360px] items-center justify-between rounded-full border border-[#E2E5EC] bg-[#F7F7F5] py-1.5 pl-5 pr-1.5 transition-colors focus-within:border-[#0044CC]"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    subscribed ? "Thanks — we'll be in touch!" : "Email Address"
                  }
                  aria-label="Email Address"
                  className="w-full bg-transparent text-[14px] text-[#081740] placeholder-[#8E97AB] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send email"
                  className="group flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#0044CC] text-[16px] font-bold text-white transition-all duration-200 hover:bg-[#B8FF00] hover:text-[#081740] active:scale-95"
                >
                  <span className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </button>
              </form>

              <p className="max-w-[320px] text-[13px] leading-[1.6] text-[#4B556B]">
                We build distinctive digital experiences that strengthen your
                brand and stand apart.
              </p>

              <div className="flex items-center gap-3 pt-1">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#E2E5EC] bg-[#F7F7F5] text-[#081740] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-[#081740]"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="col-span-2 flex flex-col gap-4">
              <h4 className="text-[14px] font-bold text-[#081740]">Navigation</h4>
              <div className="flex flex-col gap-3 text-[12px] font-medium tracking-[0.06em] text-[#4B556B]">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => scrollToSection(item.href)}
                    className="w-fit text-left transition-colors duration-200 hover:text-[#0044CC]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Disciplines */}
            <div className="col-span-2 flex flex-col gap-4">
              <h4 className="text-[14px] font-bold text-[#081740]">Disciplines</h4>
              <div className="flex flex-col gap-3 text-[12px] font-medium tracking-[0.06em] text-[#4B556B]">
                {DISCIPLINES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => scrollToSection("#services")}
                    className="w-fit text-left transition-colors duration-200 hover:text-[#0044CC]"
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Studio */}
            <div className="col-span-3 flex flex-col gap-4">
              <h4 className="text-[14px] font-bold text-[#081740]">Studio</h4>
              <div className="flex flex-col gap-3 text-[12px] font-medium tracking-[0.06em] text-[#4B556B]">
                <span>JAKARTA · GLOBAL REMOTE</span>
                <button
                  type="button"
                  onClick={copyEmail}
                  title="Click to copy email"
                  className="w-fit text-left text-[#081740] underline decoration-[#E2E5EC] underline-offset-4 transition-colors duration-200 hover:text-[#0044CC] hover:decoration-[#0044CC]"
                >
                  MARKOJANSULAIMAN13@GMAIL.COM
                </button>
                <span className="inline-flex items-center gap-2 text-[#0044CC]">
                  <span className="h-2 w-2 rounded-full bg-[#B8FF00]" />
                  AVAILABLE Q2 2026
                </span>
              </div>
            </div>
          </div>

          {/* Oversized Brandmark Row */}
          <div className="mt-12 flex items-center justify-between border-y border-[#E2E5EC] py-12">
            <Image
              src="/media/logo-navy.png"
              alt="MARKOJAN Monogram"
              width={150}
              height={95}
              className="h-[88px] w-auto object-contain"
            />
            <div className="flex items-start gap-3">
              <span className="text-[clamp(86px,10.5vw,148px)] font-black leading-[0.86] tracking-[-0.045em] text-[#081740] select-none">
                MARKOJAN
              </span>
              <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B8FF00] text-[18px] font-bold text-[#081740]">
                ©
              </span>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-8 flex items-center justify-between text-[12px] text-[#8E97AB]">
            <span>© 2026 MARKOJAN PROJECT. All rights reserved.</span>
            <span>One mind. Endless ideas. · Concept Agency Design</span>
          </div>
        </div>
      </div>

      {/* Copy Email Toast Notification */}
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#081740] px-5 py-2.5 text-[13px] font-semibold text-[#B8FF00] shadow-xl"
          >
            ✓ Copied markojansulaiman13@gmail.com
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
