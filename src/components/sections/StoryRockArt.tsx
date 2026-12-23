"use client";

import React, { useState } from "react";
import { Paintbrush } from "lucide-react";

export function StoryRockArt() {
  const [paintProgress, setPaintProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const advancePaint = () => {
    setPaintProgress((prev) => Math.min(100, prev + 8));
  };

  return (
    <section
      id="earth-art"
      aria-label="Chapter III — Earth without Art"
      className="relative flex min-h-[82svh] flex-col items-center justify-center overflow-hidden bg-[#120D09] px-6 py-24 text-[#F5EBDD]"
    >
      <div className="mx-auto max-w-3xl text-center">
        <span className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#F2B134]">
          III · The Life Within Art
        </span>

        <h2 className="mt-4 font-display text-3xl font-semibold tracking-wide text-[#F0D2A0] sm:text-5xl">
          What is Earth without Art?
          <span className="block text-[#F2B134]">Just a Rock.</span>
        </h2>

        <p className="mt-3 font-serif text-base italic text-[#F5EBDD]/75">
          Drag across the stone — or tap below — to wash it in watercolour.
        </p>

        {/* Interactive Grey Rock -> Watercolour Mountains, Sea & Sunset */}
        <div
          onPointerDown={() => {
            setIsDragging(true);
            advancePaint();
          }}
          onPointerMove={() => {
            if (isDragging) advancePaint();
          }}
          onPointerUp={() => setIsDragging(false)}
          onPointerLeave={() => setIsDragging(false)}
          className="relative mx-auto mt-10 flex h-64 w-80 sm:w-96 cursor-crosshair items-center justify-center overflow-hidden rounded-[44%_56%_48%_52%/52%_45%_55%_48%] border border-[rgba(240,210,160,0.28)] bg-[#3D3D3F] shadow-2xl select-none touch-none"
        >
          {/* Watercolour layer revealed by paintProgress */}
          <div
            style={{ opacity: paintProgress / 100 }}
            className="absolute inset-0 transition-opacity duration-300"
          >
            <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="wcSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0B1026" />
                  <stop offset="55%" stopColor="#E4673B" />
                  <stop offset="100%" stopColor="#F2B134" />
                </linearGradient>
              </defs>
              <rect width="400" height="260" fill="url(#wcSky)" />
              <circle cx="200" cy="130" r="34" fill="#F5EBDD" opacity="0.9" />
              {/* Mountains */}
              <polygon points="0,190 95,95 185,190" fill="#1F3D36" opacity="0.9" />
              <polygon points="120,190 245,80 370,190" fill="#152B26" opacity="0.95" />
              {/* Sea */}
              <rect y="188" width="400" height="72" fill="#0B1026" opacity="0.88" />
            </svg>
          </div>

          <span className="relative z-10 rounded-full bg-[#120D09]/65 px-4 py-1.5 font-sans text-[10px] uppercase tracking-[0.22em] text-[#F5EBDD]">
            {paintProgress >= 100 ? "Watercolour complete" : `${paintProgress}% painted`}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPaintProgress(100)}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.35)] px-5 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[#F0D2A0] transition-colors hover:border-[#F2B134] hover:text-[#F2B134]"
        >
          <Paintbrush className="h-3.5 w-3.5 text-[#F2B134]" />
          {paintProgress >= 100 ? "Painted" : "Paint with watercolours"}
        </button>
      </div>
    </section>
  );
}
