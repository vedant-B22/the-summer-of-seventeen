"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

const DustParticles = dynamic(
  () => import("@/components/three/DustParticles"),
  { ssr: false }
);

export function HeroDoor() {
  const { reducedMotion, preloaderDone, theme, setCursorMode, openBuySheet } =
    useSite();
  const [parallaxY, setParallaxY] = useState(0);

  // Gentle scroll parallax on the hero background
  useEffect(() => {
    if (reducedMotion) return;
    const onScroll = () => {
      setParallaxY(Math.min(70, window.scrollY * 0.16));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  const isNight = theme === "3am";

  return (
    <section
      id="hero"
      aria-label="The Summer of Seventeen Hero"
      className="relative flex min-h-[90vh] w-full items-center overflow-hidden bg-[#120D09] pt-24 pb-24 text-[#F3DFC0]"
    >
      {/*
        PLACEHOLDER ASSET NOTE:
        Replace /public/assets/hero-door-sunset.jpg with a 1920x1080 golden-hour
        wheat field photograph under a dramatic sunset sky, featuring a single
        open wooden door on the right-center with sun rays streaming through.
      */}
      <div
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(0, ${parallaxY}px, 0) scale(1.06)`,
        }}
      >
        <Image
          src="/assets/hero-door-sunset.jpg"
          alt="The Summer of Seventeen by Vedant Baviskar — golden-hour wheat field under a dramatic sunset sky with an open wooden door streaming sun rays"
          fill
          priority
          sizes="100vw"
          className={`object-cover object-[70%_center] sm:object-center transition-all duration-1000 ${
            isNight ? "brightness-[0.38] saturate-[0.6] hue-rotate-[195deg]" : ""
          }`}
        />

        {/* Dark left gradient + warm vignette for WCAG AA contrast */}
        <div
          className={`absolute inset-0 transition-colors duration-700 ${
            isNight
              ? "bg-gradient-to-r from-[#0B1424]/95 via-[#0B1424]/65 to-[#0B1424]/25"
              : "bg-gradient-to-r from-[#120D09]/92 via-[#120D09]/65 to-[#120D09]/25 sm:to-transparent"
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(18,13,9,0.72)_100%)]" />
      </div>

      {/* Soft sun-glow pulse near the open door */}
      <div
        aria-hidden="true"
        className="animate-sun-pulse pointer-events-none absolute top-[46%] left-[68%] z-10 h-72 w-72 rounded-full blur-3xl"
        style={{
          background: isNight
            ? "radial-gradient(circle, rgba(191,217,232,0.4) 0%, rgba(11,20,36,0) 72%)"
            : "radial-gradient(circle, rgba(255,244,217,0.78) 0%, rgba(232,162,74,0.38) 45%, rgba(18,13,9,0) 75%)",
        }}
      />

      {/* Decorative dark leaf & branch silhouettes in top corners */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="currentColor"
        className="pointer-events-none absolute -top-4 -left-4 z-20 h-44 w-44 text-[#0D0906]/90 sm:h-60 sm:w-60"
      >
        <path d="M0,0 L120,0 C95,28 70,35 45,52 C72,48 92,62 110,82 C78,76 58,86 38,108 C56,112 72,126 84,148 C54,135 34,142 18,172 C14,140 8,112 0,90 Z" />
        <ellipse cx="96" cy="48" rx="18" ry="7" transform="rotate(-24 96 48)" />
        <ellipse cx="64" cy="96" rx="22" ry="8" transform="rotate(-12 64 96)" />
        <ellipse cx="38" cy="144" rx="18" ry="7" transform="rotate(18 38 144)" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="currentColor"
        className="pointer-events-none absolute -top-4 -right-4 z-20 h-40 w-40 -scale-x-100 text-[#0D0906]/85 sm:h-52 sm:w-52"
      >
        <path d="M0,0 L110,0 C82,25 60,34 40,56 C64,56 84,72 98,92 C66,82 44,96 24,126 C18,95 8,70 0,52 Z" />
        <ellipse cx="82" cy="48" rx="16" ry="6" transform="rotate(-20 82 48)" />
        <ellipse cx="48" cy="94" rx="18" ry="7" transform="rotate(-8 48 94)" />
      </svg>

      {/* Subtle golden dust particles */}
      <DustParticles />

      {/* Main Content Grid */}
      <div className="relative z-30 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 sm:px-10 lg:grid-cols-12">
        {/* Left Column: Title, Eyebrow, Tagline, CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={
              preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
            }
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start"
          >
            <h1 className="flex flex-col items-start">
              <span className="font-script text-4xl sm:text-5xl md:text-6xl leading-none text-[#F0D2A0] drop-shadow-sm">
                The Summer of
              </span>
              <span className="mt-1 font-display text-[clamp(3.15rem,7.2vw,6.2rem)] font-medium uppercase leading-[0.92] tracking-[0.12em] hero-title-gradient">
                SEVENTEEN
              </span>
            </h1>

            {/* Hand-drawn underline stroke beneath SEVENTEEN */}
            <svg
              viewBox="0 0 360 16"
              fill="none"
              aria-hidden="true"
              className="mt-1.5 h-3.5 w-64 sm:w-80 text-[#E8A24A]"
            >
              <path
                d="M4 11 C95 3, 255 3, 354 9"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="animate-draw-stroke"
              />
            </svg>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={
              preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-5"
          >
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-[#F0D2A0]/90">
              Coming-of-Age Novel
            </p>
            <p className="mt-2 font-serif text-xl italic text-[#F3DFC0] sm:text-2xl">
              Some summers change everything.
            </p>
          </motion.div>

          {/* CTAs: Filled cream pill + underlined Learn More link */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={
              preloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-8 flex flex-wrap items-center gap-7"
          >
            <button
              type="button"
              onClick={() => openBuySheet("hero")}
              onMouseEnter={() => setCursorMode("pointer")}
              onMouseLeave={() => setCursorMode("default")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#F5EBDD] px-7 py-3.5 font-serif text-base font-medium text-[#0B1026] shadow-lg transition-all duration-300 hover:bg-[#F0D2A0] hover:shadow-[0_0_28px_rgba(242,177,52,0.45)]"
            >
              <span>Order now</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <a
              href="#about-showcase"
              onMouseEnter={() => setCursorMode("pointer")}
              onMouseLeave={() => setCursorMode("default")}
              className="border-b border-[#E8A24A] pb-1 font-serif text-base tracking-wide text-[#F3DFC0] transition-colors hover:text-[#F0D2A0]"
            >
              Learn More
            </a>
          </motion.div>
        </div>

        {/* Right Side: Rotated Handwritten Note with Swoosh Underline */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, rotate: -10 }}
          animate={
            preloaderDone
              ? { opacity: 1, rotate: -12 }
              : { opacity: 0, rotate: -10 }
          }
          transition={{ duration: 0.85, delay: 0.45 }}
          className="hidden lg:flex lg:col-span-5 flex-col items-end pr-6"
        >
          <div className="flex flex-col items-center text-center">
            <p className="font-handwritten text-xl leading-[1.9] text-[#F0D2A0] drop-shadow-md">
              Just one
              <br />
              summer...
              <br />
              that changed
              <br />
              it all.
            </p>
            <svg
              viewBox="0 0 180 22"
              fill="none"
              aria-hidden="true"
              className="mt-1 h-4 w-40 text-[#E8A24A]"
            >
              <path
                d="M8 15 C55 6, 120 4, 172 10"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="animate-draw-stroke"
              />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Foreground Bottom Torn-Paper Edge blending into #120D09 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[1px] left-0 right-0 z-30 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-16"
        >
          {/* Subtle cream torn-paper highlight edge on far left */}
          <path
            d="M0,18 L48,30 L102,22 L156,38 L215,28 L272,44 L330,36 L390,48 L452,40 L520,52 L590,42 L660,54 L735,44 L810,55 L885,43 L960,53 L1035,42 L1110,52 L1185,40 L1260,50 L1335,38 L1400,45 L1440,34 L1440,72 L0,72 Z"
            fill="#F3DFC0"
            fillOpacity="0.16"
          />
          <path
            d="M0,26 L52,36 L108,28 L164,44 L224,35 L280,49 L338,42 L398,53 L462,45 L530,57 L600,47 L672,58 L748,48 L822,59 L898,48 L972,57 L1048,46 L1122,56 L1196,45 L1270,54 L1344,44 L1405,49 L1440,40 L1440,72 L0,72 Z"
            fill="var(--bg-primary)"
          />
        </svg>
      </div>
    </section>
  );
}
