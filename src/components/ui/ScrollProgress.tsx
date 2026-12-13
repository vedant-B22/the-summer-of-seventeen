"use client";

import React, { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      setProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const doorAngle = Math.round(progress * 72);

  return (
    <>
      {/* Top thin amber progress line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-[70] h-[2px] bg-[#E8A33D]/15"
      >
        <div
          className="h-full bg-gradient-to-r from-[#A65A0A] via-[#E8A33D] to-[#FFF4D9] transition-[width] duration-75"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Small "door" progress icon */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-16 right-5 z-[60] hidden sm:flex items-center gap-2 rounded-full border border-[#E8A33D]/25 bg-[var(--glass-bg)] px-3 py-1.5 backdrop-blur-md shadow-lg transition-opacity duration-300 ${
          progress > 0.96 ? "opacity-0" : "opacity-100"
        }`}
      >
        <svg
          width="16"
          height="20"
          viewBox="0 0 16 20"
          fill="none"
          className="overflow-visible"
        >
          {/* Door frame */}
          <rect
            x="2"
            y="1.5"
            width="12"
            height="17"
            stroke="#E8A33D"
            strokeWidth="1.2"
          />
          {/* Opening door leaf */}
          <polygon
            points={`2,1.5 ${2 + 12 * Math.cos((doorAngle * Math.PI) / 180)},${
              1.5 + 1.5 * Math.sin((doorAngle * Math.PI) / 180)
            } ${2 + 12 * Math.cos((doorAngle * Math.PI) / 180)},${
              18.5 - 1.5 * Math.sin((doorAngle * Math.PI) / 180)
            } 2,18.5`}
            fill="#A65A0A"
            fillOpacity="0.8"
            stroke="#E8A33D"
            strokeWidth="0.9"
          />
        </svg>
        <span className="font-sans text-[10px] tracking-[0.18em] text-[var(--text-secondary)]">
          {Math.round(progress * 100)}%
        </span>
      </div>
    </>
  );
}
