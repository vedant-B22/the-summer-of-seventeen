"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSite } from "@/components/providers/SiteContext";

export function Preloader() {
  const { reducedMotion, preloaderDone, setPreloaderDone } = useSite();
  const [percent, setPercent] = useState(0);
  const [doorOpen, setDoorOpen] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setPreloaderDone(true);
      return;
    }

    let frame = 0;
    const totalFrames = 56;
    const interval = setInterval(() => {
      frame += 1;
      const next = Math.min(100, Math.round((frame / totalFrames) * 100));
      setPercent(next);
      if (next >= 100) {
        clearInterval(interval);
        setTimeout(() => setDoorOpen(true), 220);
        setTimeout(() => setPreloaderDone(true), 1150);
      }
    }, 24);

    return () => clearInterval(interval);
  }, [reducedMotion, setPreloaderDone]);

  if (preloaderDone) return null;

  return (
    <AnimatePresence>
      <motion.div
        role="status"
        aria-label="Loading The Summer of Seventeen"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0A0603] text-[#FFF4D9]"
      >
        {/* Thin amber horizon line drawing across */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-1/2 left-0 right-0 h-[1px] origin-left bg-gradient-to-r from-transparent via-[#E8A33D]/60 to-transparent"
        />

        {/* SVG Door Frame & Opening Door */}
        <div className="relative flex flex-col items-center">
          <div className="relative h-56 w-36 [perspective:900px]">
            {/* Warm light flooding through as door opens */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                doorOpen
                  ? { opacity: 1, scale: 18 }
                  : { opacity: 0.15, scale: 0.95 }
              }
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-2 rounded-sm bg-radial from-[#FFF4D9] via-[#E8A33D] to-transparent blur-sm"
            />

            <svg
              viewBox="0 0 120 190"
              fill="none"
              className="relative z-10 h-full w-full overflow-visible"
            >
              {/* Door Frame */}
              <motion.path
                d="M15 182 V12 H105 V182"
                stroke="#E8A33D"
                strokeWidth="2.5"
                strokeLinecap="square"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, ease: "easeInOut" }}
              />
              {/* Inner Door Leaf */}
              <motion.g
                style={{ transformOrigin: "102px 96px" }}
                animate={doorOpen ? { rotateY: -78 } : { rotateY: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.rect
                  x="18"
                  y="15"
                  width="84"
                  height="167"
                  fill="#1A1008"
                  stroke="#A65A0A"
                  strokeWidth="1.5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                />
                <circle cx="28" cy="98" r="2.5" fill="#E8A33D" />
              </motion.g>
            </svg>
          </div>

          {/* Serif percentage counter */}
          <div className="mt-6 flex flex-col items-center gap-2">
            <span className="font-display text-3xl tracking-[0.15em] text-[#E8A33D]">
              {percent}%
            </span>
            <button
              type="button"
              onClick={() => setPreloaderDone(true)}
              className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#FFF4D9]/45 transition-colors hover:text-[#E8A33D]"
            >
              Skip intro
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
