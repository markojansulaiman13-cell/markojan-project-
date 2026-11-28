"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToSection } from "./SmoothScrollProvider";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Blog", href: "#blog" },
];

const DRAWER_LINKS = [
  { label: "Home", href: "#top", index: "01" },
  { label: "About", href: "#about", index: "02" },
  { label: "Services", href: "#services", index: "03" },
  { label: "Selected Work", href: "#work", index: "04" },
  { label: "Blog", href: "#blog", index: "05" },
  { label: "Book A Call", href: "#contact", index: "06" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => scrollToSection(href), menuOpen ? 160 : 0);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#F7F7F5]/85 backdrop-blur-md border-b border-[#E2E5EC]"
            : "bg-[#F7F7F5]/95 border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 md:h-[84px] md:px-16">
          {/* Brand Lockup */}
          <button
            type="button"
            onClick={() => handleNav("#top")}
            className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0044CC] rounded"
          >
            <Image
              src="/media/logo-navy.png"
              alt="MARKOJAN PROJECT"
              width={30}
              height={19}
              priority
              className="h-[18px] w-auto transition-transform duration-200 group-hover:scale-105 md:h-[19px]"
            />
            <span className="text-[13px] font-black tracking-[0.06em] text-[#081740] md:text-[14px]">
              <span className="md:hidden">MARKOJAN</span>
              <span className="hidden md:inline">MARKOJAN PROJECT</span>
            </span>
          </button>

          {/* Desktop Center CTA */}
          <button
            type="button"
            onClick={() => handleNav("#contact")}
            className="group hidden flex-col items-center gap-[5px] py-1 md:flex"
          >
            <span className="flex items-center gap-2 text-[14px] font-semibold text-[#081740] transition-colors duration-200 group-hover:text-[#0044CC]">
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
              <span>Book A Call</span>
            </span>
            <span className="h-[1.5px] w-full bg-[#0044CC] transition-all duration-200 group-hover:h-[2.5px] group-hover:bg-[#B8FF00]" />
          </button>

          {/* Right Actions */}
          <div className="flex items-center gap-4 md:gap-9">
            <nav aria-label="Primary navigation" className="hidden items-center gap-9 md:flex">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNav(link.href)}
                  className="group relative flex flex-col items-center gap-1 py-1 text-[13px] font-medium text-[#4B556B] transition-colors duration-200 hover:text-[#0044CC]"
                >
                  <span>{link.label}</span>
                  <span className="h-[1.5px] w-7 origin-center scale-x-0 bg-[#0044CC] transition-transform duration-200 ease-out group-hover:scale-x-100" />
                </button>
              ))}
            </nav>

            {/* Mobile Book Call Pill */}
            <button
              type="button"
              onClick={() => handleNav("#contact")}
              className="rounded-full bg-[#0044CC] px-4 py-2 text-[12px] font-semibold text-white transition-colors duration-200 hover:bg-[#081740] hover:text-[#B8FF00] active:scale-95 md:hidden"
            >
              Book Call
            </button>

            {/* Minimal 2-Line Menu Button */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="group relative flex h-8 w-8 flex-col items-end justify-center gap-[7px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0044CC] rounded"
            >
              <span
                className={`h-[2px] bg-[#081740] transition-all duration-300 ${
                  menuOpen
                    ? "w-[26px] translate-y-[4.5px] rotate-45 bg-[#0044CC]"
                    : "w-[28px] group-hover:bg-[#0044CC]"
                }`}
              />
              <span
                className={`h-[2px] bg-[#081740] transition-all duration-300 ${
                  menuOpen
                    ? "w-[26px] -translate-y-[4.5px] -rotate-45 bg-[#0044CC]"
                    : "w-[20px] group-hover:w-[28px] group-hover:bg-[#0044CC]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Midnight Cobalt Editorial Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#081740] px-6 py-6 text-white md:px-16 md:py-9"
          >
            <div className="mx-auto flex w-full max-w-[1312px] items-center justify-between">
              <div className="flex items-center gap-3">
                <Image
                  src="/media/logo-lime.png"
                  alt="MARKOJAN PROJECT"
                  width={30}
                  height={19}
                  className="h-[19px] w-auto"
                />
                <span className="text-[14px] font-black tracking-[0.06em] text-white">
                  MARKOJAN PROJECT
                </span>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-[#081740]"
              >
                ✕
              </button>
            </div>

            <nav className="mx-auto flex w-full max-w-[1312px] flex-col gap-3 py-8 md:gap-4">
              {DRAWER_LINKS.map((item, i) => (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 + i * 0.045,
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => handleNav(item.href)}
                  className="group flex items-baseline gap-4 border-b border-white/10 pb-3 text-left transition-colors hover:border-[#B8FF00]/60 md:gap-6 md:pb-4"
                >
                  <span className="text-[12px] font-semibold tracking-widest text-[#B8FF00]">
                    {item.index}
                  </span>
                  <span className="text-[34px] font-bold tracking-[-0.03em] text-white transition-all duration-200 group-hover:translate-x-3 group-hover:text-[#B8FF00] md:text-[56px]">
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="mx-auto flex w-full max-w-[1312px] flex-col justify-between gap-3 text-[12px] tracking-[0.06em] text-[#94A3C8] md:flex-row">
              <span>ONE MIND. ENDLESS IDEAS. · JAKARTA · GLOBAL REMOTE</span>
              <a
                href="mailto:markojansulaiman13@gmail.com"
                className="text-white transition-colors hover:text-[#B8FF00]"
              >
                MARKOJANSULAIMAN13@GMAIL.COM
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
