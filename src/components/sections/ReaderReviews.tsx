"use client";

import React from "react";
import { Star, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

const PLACEHOLDER_REVIEWS = [
  {
    id: "rev-1",
    quote:
      "TODO: Replace with a real reader review from Amazon or Goodreads.",
    reviewer: "TODO: Reader Name #1",
    source: "Placeholder Review",
  },
  {
    id: "rev-2",
    quote:
      "TODO: Replace with a real reader review highlighting what resonated most.",
    reviewer: "TODO: Reader Name #2",
    source: "Placeholder Review",
  },
  {
    id: "rev-3",
    quote:
      "TODO: Replace with a real reader quote about Veer, his friends, or the 3 a.m. scenes.",
    reviewer: "TODO: Reader Name #3",
    source: "Placeholder Review",
  },
  {
    id: "rev-4",
    quote:
      "TODO: Replace with an early reader or beta-reader testimonial.",
    reviewer: "TODO: Reader Name #4",
    source: "Placeholder Review",
  },
];

export function ReaderReviews() {
  const track = [...PLACEHOLDER_REVIEWS, ...PLACEHOLDER_REVIEWS];

  return (
    <section
      id="reviews"
      aria-label="What Readers Say"
      className="relative overflow-hidden py-28"
    >
      <div className="mx-auto max-w-6xl px-6 text-center">
        <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#E8A33D]">
          Reader Notes
        </span>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[var(--text-primary)] sm:text-5xl">
          What Readers Say
        </h2>
        <p className="mt-3 font-serif text-sm italic text-[var(--text-muted)]">
          Placeholder slots below — replace with real reviews as they arrive.
        </p>
      </div>

      {/* Infinite Marquee */}
      <div className="mt-12 flex overflow-hidden">
        <div className="animate-marquee flex gap-6 px-3">
          {track.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className="flex w-[320px] sm:w-[370px] shrink-0 flex-col justify-between rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-7 backdrop-blur-md"
            >
              <div>
                <div
                  aria-label="Placeholder rating"
                  className="flex items-center gap-1 text-[#E8A33D]/60"
                >
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 font-serif text-lg italic leading-relaxed text-[var(--text-primary)]">
                  “{item.quote}”
                </p>
              </div>
              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-primary)]">
                  {item.reviewer}
                </p>
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {item.source}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-12 flex justify-center px-6">
        <MagneticButton
          href="https://www.amazon.in/dp/B0HKG3VVRN"
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
        >
          Leave your review on Amazon
          <ArrowUpRight className="h-4 w-4" />
        </MagneticButton>
      </div>
    </section>
  );
}
