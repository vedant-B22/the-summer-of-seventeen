"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

interface SampleSpread {
  chapter: string;
  leftPage: number;
  rightPage: number;
  leftTitle?: string;
  leftBody: string;
  rightBody: string;
}

const SPREADS: SampleSpread[] = [
  {
    chapter: "Chapter One · Placeholder Excerpt",
    leftPage: 1,
    rightPage: 2,
    leftTitle: "Before the Door",
    leftBody:
      "TODO: Replace this placeholder with the opening paragraphs of Chapter One from The Summer of Seventeen. Keep the drop cap on the first letter so the book spread looks authentic. Veer's dog sits by the porch, listening to the stillness before midnight.",
    rightBody:
      "TODO: Replace with the continuation of the excerpt on page 2. Notice how the pages flip with a warm paper texture, subtle spine shadow, and Crimson Pro serif typography tailored for comfortable reading.",
  },
  {
    chapter: "Chapter Three · Placeholder Excerpt",
    leftPage: 3,
    rightPage: 4,
    leftBody:
      "TODO: Replace this spread with a second sample passage — for example, the arrival at the camp in the pines with the three friends who refuse to leave Veer alone.",
    rightBody:
      "TODO: Replace with the next page of your chosen excerpt. Readers can click the page corners, use the arrow buttons, or swipe on touch devices to turn pages.",
  },
  {
    chapter: "Chapter Seven · Placeholder Excerpt",
    leftPage: 5,
    rightPage: 6,
    leftBody:
      "TODO: Replace with a third sample passage — perhaps a quiet conversation or a humorous moment where Veer realizes nobody else received the handbook either.",
    rightBody:
      "TODO: End of preview! Add a short teaser line here or invite the reader to step through the door and pick up the paperback on Amazon.",
  },
];

export function SampleReader() {
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const { playPageFlipSound, setCursorMode, reducedMotion } = useSite();

  const spread = SPREADS[spreadIdx];

  const turn = (delta: number) => {
    const next = spreadIdx + delta;
    if (next < 0 || next >= SPREADS.length) return;
    setDirection(delta);
    setSpreadIdx(next);
    playPageFlipSound();
  };

  return (
    <section
      id="sample"
      aria-label="Read a Sample"
      className="relative py-28 px-6"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#E8A33D]">
            Inside the Pages
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[var(--text-primary)] sm:text-5xl">
            Read a Sample
          </h2>
          <p className="mt-3 font-serif text-base italic text-[var(--text-secondary)]">
            Click the page corners or arrows to turn the pages.
          </p>
        </div>

        {/* 3D Open Book Container */}
        <div
          onMouseEnter={() => setCursorMode("open")}
          onMouseLeave={() => setCursorMode("default")}
          className="relative mx-auto mt-12 max-w-4xl [perspective:1800px]"
        >
          <div className="relative overflow-hidden rounded-xl border border-[#A65A0A]/30 bg-[#F7E8C8] text-[#1A1008] shadow-[0_30px_70px_rgba(26,16,8,0.28)]">
            {/* Center book spine shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-10 hidden w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#1A1008]/15 to-transparent md:block"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={spreadIdx}
                custom={direction}
                initial={
                  reducedMotion
                    ? false
                    : {
                        rotateY: direction > 0 ? 14 : -14,
                        opacity: 0.35,
                      }
                }
                animate={{ rotateY: 0, opacity: 1 }}
                exit={
                  reducedMotion
                    ? undefined
                    : {
                        rotateY: direction > 0 ? -14 : 14,
                        opacity: 0.35,
                      }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid min-h-[420px] grid-cols-1 md:grid-cols-2"
              >
                {/* Left Page */}
                <div
                  onClick={() => turn(-1)}
                  className={`relative flex flex-col justify-between border-b border-[#A65A0A]/15 p-8 sm:p-11 md:border-r md:border-b-0 ${
                    spreadIdx > 0 ? "cursor-pointer" : ""
                  }`}
                >
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A65A0A]">
                      {spread.chapter}
                    </p>
                    {spread.leftTitle && (
                      <h3 className="mt-3 font-display text-2xl font-semibold text-[#1A1008]">
                        {spread.leftTitle}
                      </h3>
                    )}
                    <p
                      className={`mt-5 font-serif text-lg leading-[1.85] text-[#1A1008]/90 ${
                        spreadIdx === 0
                          ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#A65A0A]"
                          : ""
                      }`}
                    >
                      {spread.leftBody}
                    </p>
                  </div>
                  <span className="mt-8 font-serif text-xs text-[#1A1008]/50">
                    {spread.leftPage}
                  </span>
                </div>

                {/* Right Page */}
                <div
                  onClick={() => turn(1)}
                  className={`relative flex flex-col justify-between p-8 sm:p-11 ${
                    spreadIdx < SPREADS.length - 1 ? "cursor-pointer" : ""
                  }`}
                >
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#1A1008]/45">
                      The Summer of Seventeen
                    </p>
                    <p className="mt-8 font-serif text-lg leading-[1.85] text-[#1A1008]/90">
                      {spread.rightBody}
                    </p>
                  </div>
                  <div className="mt-8 flex items-center justify-between">
                    <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#A65A0A]">
                      {spreadIdx < SPREADS.length - 1
                        ? "Click corner to flip →"
                        : "End of sample"}
                    </span>
                    <span className="font-serif text-xs text-[#1A1008]/50">
                      {spread.rightPage}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Page Navigation Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => turn(-1)}
              disabled={spreadIdx === 0}
              aria-label="Previous pages"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[#E8A33D] disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-sans text-xs tracking-[0.2em] text-[var(--text-muted)]">
              Spread {spreadIdx + 1} / {SPREADS.length}
            </span>
            <button
              type="button"
              onClick={() => turn(1)}
              disabled={spreadIdx === SPREADS.length - 1}
              aria-label="Next pages"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[#E8A33D] disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
