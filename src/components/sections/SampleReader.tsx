"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

interface SampleSpread {
  chapter: string;
  leftPage: number;
  rightPage: number;
  leftTitle?: string;
  leftParagraphs: string[];
  rightParagraphs: string[];
  isEndCliffhanger?: boolean;
}

const SPREADS: SampleSpread[] = [
  {
    chapter: "Chapter I · The Blueprint",
    leftPage: 5,
    rightPage: 6,
    leftTitle: "The Blueprint",
    leftParagraphs: [
      "I am turning sixteen tomorrow, and I don’t know whether to feel excited or terrified.",
      "Sounds strange, right?",
      "Well, a teenager with no friends is like a soul without a body. They are more useful together, though a soul alone is powerful enough. It just suffers from loneliness.",
      "My plan for tomorrow is binge-watching my favourite show and enjoying my own company. I will celebrate my birthday the way I want, alone in my comfort place with pizza and drinks. Or rather, that is the only option available to me, whether I want it or not.",
    ],
    rightParagraphs: [
      "It is almost two hours to midnight, and as always I am hoping that someone, anyone, will call me at the stroke of twelve and wish me a happy birthday. I don’t have friends, but I do have a family, and I am sure my father will not forget to call me at exactly 12 a.m., even though he is mostly overseas on business trips and we meet only twice a month. He has done it without fail for the last fifteen years.",
      "I live with my mom and Max, my dog. Mom is mostly out for work, so Max and I spend most of our time together. She had promised to take a day off for my sweet sixteenth, but unfortunately a so-called corporate emergency came up, and no leave could be granted.",
      "The clock reached twelve, and I waited for my father’s call.",
    ],
    isEndCliffhanger: true,
  },
];

export function SampleReader() {
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [flippedToEnd, setFlippedToEnd] = useState(false);
  const { playPageFlipSound, setCursorMode, reducedMotion, openBuySheet } =
    useSite();

  const spread = SPREADS[spreadIdx];

  const handleTurnToCliffhanger = () => {
    playPageFlipSound();
    setFlippedToEnd(true);
  };

  const handleBackToBook = () => {
    playPageFlipSound();
    setFlippedToEnd(false);
    setSpreadIdx(0);
  };

  return (
    <section
      id="sample"
      aria-label="Read the first page"
      className="relative py-24 px-6"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#F2B134]">
            Chapter I · Excerpt
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#F0D2A0] sm:text-5xl">
            Read the First Page
          </h2>
          <p className="mt-3 font-serif text-base italic text-[#F5EBDD]/80">
            From Chapter I: The Blueprint. Click the page corner when you reach
            midnight.
          </p>
        </div>

        {/* 3D Open Book Container */}
        <div
          onMouseEnter={() => setCursorMode("open")}
          onMouseLeave={() => setCursorMode("default")}
          className="relative mx-auto mt-12 max-w-4xl [perspective:1800px]"
        >
          <AnimatePresence mode="wait">
            {!flippedToEnd ? (
              <motion.div
                key="book-spread"
                initial={reducedMotion ? false : { rotateY: -8, opacity: 0.5 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { rotateY: -18, opacity: 0 }
                }
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-xl border border-[#E8A24A]/30 bg-[#F5EBDD] text-[#120D09] shadow-[0_30px_70px_rgba(0,0,0,0.5)]"
              >
                {/* Center book spine shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-10 hidden w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#120D09]/15 to-transparent md:block"
                />

                <div className="grid min-h-[460px] grid-cols-1 md:grid-cols-2">
                  {/* Left Page */}
                  <div className="relative flex flex-col justify-between border-b border-[#A65A0A]/15 p-8 sm:p-10 md:border-r md:border-b-0">
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#A65A0A]">
                        {spread.chapter}
                      </p>
                      {spread.leftTitle && (
                        <h3 className="mt-2 font-display text-2xl font-semibold text-[#120D09]">
                          {spread.leftTitle}
                        </h3>
                      )}
                      <div className="mt-4 space-y-3 font-serif text-[17px] leading-[1.75] text-[#120D09]/92">
                        {spread.leftParagraphs.map((p, i) => (
                          <p
                            key={i}
                            className={
                              i === 0
                                ? "first-letter:float-left first-letter:mr-2.5 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#A65A0A]"
                                : ""
                            }
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    </div>
                    <span className="mt-6 font-serif text-xs text-[#120D09]/50">
                      {spread.leftPage}
                    </span>
                  </div>

                  {/* Right Page */}
                  <div
                    onClick={handleTurnToCliffhanger}
                    className="relative flex cursor-pointer flex-col justify-between p-8 sm:p-10 transition-colors hover:bg-[#EFE2CE]"
                  >
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#120D09]/45">
                        The Summer of Seventeen
                      </p>
                      <div className="mt-6 space-y-3 font-serif text-[17px] leading-[1.75] text-[#120D09]/92">
                        {spread.rightParagraphs.map((p, i) => (
                          <p
                            key={i}
                            className={
                              i === spread.rightParagraphs.length - 1
                                ? "font-semibold italic text-[#120D09]"
                                : ""
                            }
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A65A0A]">
                        Turn the page →
                      </span>
                      <span className="font-serif text-xs text-[#120D09]/50">
                        {spread.rightPage}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* Fade to black cliffhanger card */
              <motion.div
                key="cliffhanger"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="flex min-h-[460px] flex-col items-center justify-center rounded-xl border border-[rgba(240,210,160,0.28)] bg-[#060812] p-10 text-center text-[#F5EBDD] shadow-2xl"
              >
                <p className="font-display text-3xl italic text-[#F0D2A0] sm:text-5xl">
                  Did the phone ring? Turn the page.
                </p>
                <p className="mt-4 max-w-md font-serif text-lg text-[#F5EBDD]/75">
                  Continue Chapter I in the paperback edition of{" "}
                  <em>The Summer of Seventeen</em>.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => openBuySheet("sample_cliffhanger")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5EBDD] px-7 py-3.5 font-serif text-base font-medium text-[#0B1026] transition-colors hover:bg-[#F2B134]"
                  >
                    Order now
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleBackToBook}
                    className="inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.3)] px-5 py-3 font-sans text-xs uppercase tracking-[0.18em] text-[#F0D2A0] transition-colors hover:border-[#F2B134]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Read page again
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleBackToBook}
              disabled={!flippedToEnd}
              aria-label="Back to Chapter I"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[#F2B134] disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-sans text-xs tracking-[0.2em] text-[var(--text-muted)]">
              {flippedToEnd ? "Midnight" : "Pages 5 – 6"}
            </span>
            <button
              type="button"
              onClick={handleTurnToCliffhanger}
              disabled={flippedToEnd}
              aria-label="Turn the page"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[#F2B134] disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
