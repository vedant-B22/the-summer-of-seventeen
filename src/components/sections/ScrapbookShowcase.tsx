"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

export function ScrapbookShowcase() {
  const { reducedMotion, setCursorMode } = useSite();

  return (
    <section
      id="about-showcase"
      aria-label="About the Book, Scrapbook, and Author"
      className="relative overflow-hidden bg-[var(--bg-primary)] py-20 px-6 sm:px-10 text-[#F3DFC0]"
    >
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12">
        {/* LEFT COLUMN: ABOUT THE BOOK */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-4"
        >
          <div className="flex items-center gap-3">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-[#E8A24A]">
              About the Book
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] w-16 bg-[rgba(240,210,160,0.3)]"
            />
          </div>

          <p className="mt-5 font-serif text-[17px] leading-[1.75] text-[#F3DFC0]/90">
            The Summer of &apos;17 is a heartfelt journey through the highs and
            lows of teenage life — from loneliness to love, from pain to
            happiness, from losing yourself to finally finding who you really
            are.
          </p>

          <p className="mt-4 font-serif text-[17px] leading-[1.7] text-[#F0D2A0]">
            A story that stays with you, long after the summer ends.
          </p>

          <div className="mt-7">
            <a
              href="#blueprint"
              onMouseEnter={() => setCursorMode("pointer")}
              onMouseLeave={() => setCursorMode("default")}
              className="group inline-flex items-center gap-2 rounded-md border border-[rgba(240,210,160,0.35)] bg-[#1A130E]/75 px-5 py-2.5 font-serif text-sm tracking-wide text-[#F3DFC0] transition-all duration-300 hover:border-[#E8A24A] hover:shadow-[0_0_18px_rgba(232,162,74,0.22)]"
            >
              <span>Discover More</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E8A24A] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        {/* CENTER COLUMN: SCRAPBOOK POLAROIDS & DOODLES */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="relative flex min-h-[300px] items-center justify-center lg:col-span-4"
        >
          {/* Hand-drawn Star Doodle (top right) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            fill="none"
            className="pointer-events-none absolute top-2 right-6 h-8 w-8 text-[#F0D2A0]/65"
          >
            <path
              d="M20 3 L24 14 L36 15 L26 22 L30 34 L20 27 L10 34 L14 22 L4 15 L16 14 Z"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>

          {/* Polaroids Container */}
          <div className="relative flex items-center justify-center">
            {/*
              PLACEHOLDER ASSET NOTE:
              Replace /public/assets/polaroid-friends.jpg (600x600) with a photo of
              friends silhouetted at sunset.
            */}
            <div className="group relative -mr-6 -mt-8 w-40 sm:w-44 -rotate-6 bg-[#F3DFC0] p-2.5 pb-8 shadow-[0_20px_45px_rgba(0,0,0,0.65)] transition-all duration-500 ease-out hover:z-20 hover:-translate-y-2 hover:rotate-0">
              {/* Translucent tape strip */}
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-12 -translate-x-1/2 -rotate-2 bg-[#E8A24A]/45 backdrop-blur-[1px]"
              />
              <div className="relative aspect-square w-full overflow-hidden bg-[#120D09]">
                <Image
                  src="/assets/polaroid-friends.jpg"
                  alt="Friends silhouetted against a golden sunset"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
            </div>

            {/*
              PLACEHOLDER ASSET NOTE:
              Replace /public/assets/polaroid-trees.jpg (600x600) with a photo of
              tree silhouettes against a dusk sunset sky.
            */}
            <div className="group relative z-10 mt-10 w-40 sm:w-44 rotate-6 bg-[#F3DFC0] p-2.5 pb-8 shadow-[0_24px_50px_rgba(0,0,0,0.75)] transition-all duration-500 ease-out hover:z-20 hover:-translate-y-2 hover:rotate-0">
              {/* Translucent tape strip */}
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-12 -translate-x-1/2 rotate-3 bg-[#E8A24A]/45 backdrop-blur-[1px]"
              />
              <div className="relative aspect-square w-full overflow-hidden bg-[#120D09]">
                <Image
                  src="/assets/polaroid-trees.jpg"
                  alt="Tree silhouettes against a warm sunset sky"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 text-center font-handwritten text-[11px] text-[#120D09]">
                Summer &apos;17 ♡
              </p>
            </div>
          </div>

          {/* Paper Airplane with Dashed Trail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-4 flex items-center"
          >
            <svg
              viewBox="0 0 110 60"
              fill="none"
              className="h-14 w-24 text-[#F0D2A0]/65"
            >
              <path
                d="M4 50 C25 54, 42 42, 46 30 C49 21, 36 22, 38 32 C41 44, 65 44, 84 26"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeDasharray="3.5 3.5"
              />
              <g className="animate-plane">
                <path
                  d="M78 22 L106 8 L92 32 L87 24 Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                  fill="#120D09"
                />
                <path
                  d="M87 24 L106 8"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
              </g>
            </svg>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: ABOUT THE AUTHOR + TORN-PAPER PORTRAIT */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="relative flex items-center justify-between gap-5 lg:col-span-4"
        >
          <div className="max-w-[260px]">
            <div className="flex items-center gap-3">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-[#E8A24A]">
                About the Author
              </span>
              <span
                aria-hidden="true"
                className="h-[1px] w-12 bg-[rgba(240,210,160,0.3)]"
              />
            </div>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-medium tracking-wide text-[#F0D2A0]">
              Vedant Baviskar
            </h2>

            <p className="mt-3 font-serif text-base italic leading-relaxed text-[#F3DFC0]/85">
              A dreamer, a storyteller, and a believer in the magic of second
              chances.
            </p>

            <div className="mt-6">
              <a
                href="#author"
                onMouseEnter={() => setCursorMode("pointer")}
                onMouseLeave={() => setCursorMode("default")}
                className="group inline-flex items-center gap-2 rounded-md border border-[rgba(240,210,160,0.35)] bg-[#1A130E]/75 px-5 py-2.5 font-serif text-sm tracking-wide text-[#F3DFC0] transition-all duration-300 hover:border-[#E8A24A] hover:shadow-[0_0_18px_rgba(232,162,74,0.22)]"
              >
                <span>Know More</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#E8A24A] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/*
            PLACEHOLDER ASSET NOTE:
            Replace /public/assets/author-silhouette.jpg (700x850) with an author
            portrait silhouette from behind looking at the sunset.
          */}
          <div className="relative -mr-6 hidden sm:block h-56 w-40 shrink-0 -rotate-3 bg-[#F3DFC0] p-1.5 shadow-2xl">
            <div className="relative h-full w-full overflow-hidden bg-[#120D09]">
              <Image
                src="/assets/author-silhouette.jpg"
                alt="Vedant Baviskar author silhouette looking at the sunset"
                fill
                sizes="170px"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
