"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { scrollToSection } from "./SmoothScrollProvider";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
];

const DRAWER_LINKS = [
  { label: "Home", href: "#top", index: "01" },
  { label: "About", href: "#about", index: "02" },
  { label: "Gallery", href: "#gallery", index: "03" },
  { label: "Selected Work", href: "#work", index: "04" },
  { label: "Contact", href: "#contact", index: "05" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion() ?? false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (href: string, e?: MouseEvent<HTMLAnchorElement>) => {
    if (e) e.preventDefault();
    setMenuOpen(false);
    setTimeout(() => scrollToSection(href), menuOpen ? 160 : 0);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "border-b border-[#E2E5EC] bg-[#F7F7F5]/90 backdrop-blur-md"
            : "border-b border-transparent bg-[#F7F7F5]"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 md:h-[84px] md:px-16">
          {/* Brand Lockup */}
          <a
            href="#top"
            onClick={(e) => handleNav("#top", e)}
            className="group flex min-h-[44px] items-center gap-3 rounded text-left"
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
          </a>

          {/* Desktop Minimal Navigation (Work · About · Gallery) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-9 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNav(link.href, e)}
                className="group relative flex min-h-[44px] flex-col items-center justify-center gap-1 text-[13px] font-medium text-[#4B556B] transition-colors duration-200 hover:text-[#0044CC]"
              >
                <span>{link.label}</span>
                <span className="h-[1.5px] w-7 origin-center scale-x-0 bg-[#0044CC] transition-transform duration-200 ease-out group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Mobile 44x44 Minimal 2-Line Menu Button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="group relative flex h-11 w-11 flex-col items-end justify-center gap-[7px] rounded px-2 md:hidden"
          >
            <span
              className={`h-[2px] bg-[#081740] transition-all duration-300 ${
                menuOpen
                  ? "w-[24px] translate-y-[4.5px] rotate-45 bg-[#0044CC]"
                  : "w-[24px] group-hover:bg-[#0044CC]"
              }`}
            />
            <span
              className={`h-[2px] bg-[#081740] transition-all duration-300 ${
                menuOpen
                  ? "w-[24px] -translate-y-[4.5px] -rotate-45 bg-[#0044CC]"
                  : "w-[16px] group-hover:w-[24px] group-hover:bg-[#0044CC]"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Midnight Cobalt Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, clipPath: "inset(0 0 0% 0)" }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
            }
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#081740] px-6 py-6 text-white"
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
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-[#081740]"
              >
                ✕
              </button>
            </div>

            <nav
              aria-label="Mobile navigation links"
              className="mx-auto flex w-full max-w-[1312px] flex-col gap-3 py-8"
            >
              {DRAWER_LINKS.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReduced ? 0 : 0.06 + i * 0.04,
                    duration: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={(e) => handleNav(item.href, e)}
                  className="group flex items-baseline gap-4 border-b border-white/10 pb-3 text-left transition-colors hover:border-[#B8FF00]/60"
                >
                  <span className="text-[12px] font-semibold tracking-widest text-[#B8FF00]">
                    {item.index}
                  </span>
                  <span className="text-[32px] font-bold tracking-[-0.03em] text-white transition-transform duration-200 group-hover:translate-x-2 group-hover:text-[#B8FF00]">
                    {item.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="mx-auto flex w-full max-w-[1312px] flex-col gap-2 text-[12px] tracking-[0.06em] text-[#A6B1C9]">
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
