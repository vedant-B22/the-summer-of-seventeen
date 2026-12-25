"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun, Volume2, VolumeX, Menu, X, ArrowRight } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about-showcase" },
  { label: "The Book", href: "#blueprint" },
  { label: "Cast", href: "#characters" },
  { label: "Sample", href: "#sample" },
  { label: "Author", href: "#author" },
  { label: "Contact", href: "#step-through" },
];

export function Navbar() {
  const {
    theme,
    toggleTheme,
    soundEnabled,
    toggleSound,
    setCursorMode,
    openBuySheet,
  } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollY = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_LINKS[i].href);
        if (el instanceof HTMLElement && el.offsetTop <= scrollY) {
          setActiveHref(NAV_LINKS[i].href);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[65] border-b border-[rgba(240,210,160,0.25)] transition-colors duration-300 ${
          scrolled || menuOpen
            ? "bg-[#120D09]/88 backdrop-blur-md"
            : "bg-gradient-to-b from-[#120D09]/70 to-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-10"
        >
          {/* Left: Site logo + script title with hand-drawn underline */}
          <a
            href="#hero"
            onClick={() => setActiveHref("#hero")}
            onMouseEnter={() => setCursorMode("pointer")}
            onMouseLeave={() => setCursorMode("default")}
            className="group relative flex shrink-0 items-center gap-3.5 whitespace-nowrap"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="The Summer of Seventeen by Vedant Baviskar — coming of age novel"
              width={48}
              height={48}
              className="h-11 w-11 shrink-0 rounded-md object-contain sm:h-12 sm:w-12"
            />
            <span className="flex flex-col items-start">
              <span className="font-script text-[1.7rem] sm:text-[2.15rem] leading-none text-[#F0D2A0] transition-colors group-hover:text-[#F3DFC0]">
                The Summer of Seventeen
              </span>
              <svg
                viewBox="0 0 210 10"
                fill="none"
                aria-hidden="true"
                className="mt-0.5 h-2.5 w-48 sm:w-56 text-[#E8A24A]/80"
              >
                <path
                  d="M2 7 C62 2, 148 2, 208 6"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </a>

          {/* Center: Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  onMouseEnter={() => setCursorMode("pointer")}
                  onMouseLeave={() => setCursorMode("default")}
                  className={`relative whitespace-nowrap font-serif text-[16.5px] tracking-wide transition-colors ${
                    isActive
                      ? "text-[#F0D2A0]"
                      : "text-[#F3DFC0]/80 hover:text-[#F0D2A0]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[#E8A24A]"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right: Pre-Order CTA + subtle theme/sound controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleThemeClick}
              onMouseEnter={() => setCursorMode("pointer")}
              onMouseLeave={() => setCursorMode("default")}
              aria-label={`Switch to ${
                theme === "golden" ? "3 a.m. rain night" : "Golden Hour"
              } mode`}
              title={
                theme === "golden" ? "Switch to 3 A.M. Mode" : "Golden Hour Mode"
              }
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(240,210,160,0.25)] text-[#F0D2A0] transition-colors hover:border-[#E8A24A]"
            >
              {theme === "golden" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4 text-[#BFD9E8]" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleSound}
              onMouseEnter={() => setCursorMode("pointer")}
              onMouseLeave={() => setCursorMode("default")}
              aria-label={soundEnabled ? "Mute ambient sound" : "Enable sound"}
              aria-pressed={soundEnabled}
              title={soundEnabled ? "Sound On" : "Sound Muted"}
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(240,210,160,0.25)] text-[#F0D2A0] transition-colors hover:border-[#E8A24A]"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4 opacity-60" />
              )}
            </button>

            <button
              type="button"
              onClick={() => openBuySheet("navbar")}
              onMouseEnter={() => setCursorMode("pointer")}
              onMouseLeave={() => setCursorMode("default")}
              className="group hidden sm:inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.42)] bg-[#1A130E]/60 px-6 py-2.5 font-serif text-[15px] tracking-wide text-[#F3DFC0] transition-all duration-300 hover:border-[#F2B134] hover:shadow-[0_0_20px_rgba(242,177,52,0.3)]"
            >
              <span>Order now</span>
              <ArrowRight className="h-4 w-4 text-[#F2B134] transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(240,210,160,0.3)] text-[#F3DFC0] lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[64] flex flex-col items-center justify-center bg-[#120D09]/96 px-6 text-[#F3DFC0] backdrop-blur-2xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col items-center gap-5"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveHref(link.href);
                    setMenuOpen(false);
                  }}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  className="font-display text-3xl tracking-wider text-[#F0D2A0] transition-colors hover:text-[#E8A24A]"
                >
                  {link.label}
                </motion.a>
              ))}

              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleThemeClick}
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.3)] px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[#F0D2A0]"
                >
                  {theme === "golden" ? "3 A.M. Mode" : "Golden Hour"}
                </button>
                <button
                  type="button"
                  onClick={toggleSound}
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.3)] px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[#F0D2A0]"
                >
                  {soundEnabled ? "Sound: On" : "Sound: Off"}
                </button>
              </div>

              <motion.button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openBuySheet("mobile_menu");
                }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.35 }}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#F5EBDD] px-8 py-3 font-serif text-base font-medium text-[#0B1026]"
              >
                Order now →
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
