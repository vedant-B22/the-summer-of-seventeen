"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSite } from "@/components/providers/SiteContext";

const INTRO_STORAGE_KEY = "tsos_midnight_intro_seen_v1";

export function Preloader() {
  const { reducedMotion, preloaderDone, setPreloaderDone } = useSite();
  const [clockText, setClockText] = useState("11:58");
  const [doorOpen, setDoorOpen] = useState(false);

  const finishIntro = () => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setPreloaderDone(true);
  };

  useEffect(() => {
    try {
      if (
        reducedMotion ||
        window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1"
      ) {
        setPreloaderDone(true);
        return;
      }
    } catch {
      // continue if sessionStorage is unavailable
    }

    const t1 = setTimeout(() => setClockText("11:59"), 750);
    const t2 = setTimeout(() => setClockText("12:00"), 1550);
    const t3 = setTimeout(() => setDoorOpen(true), 2200);
    const t4 = setTimeout(() => finishIntro(), 3300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  if (preloaderDone) return null;

  return (
    <AnimatePresence>
      <motion.div
        role="status"
        aria-label="Midnight bedroom intro: The Summer of Seventeen"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.55 }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0B1026] px-6 text-[#F5EBDD]"
      >
        {/* Warm golden light flooding as the door opens */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={
            doorOpen
              ? { opacity: 0.95, scale: 16 }
              : { opacity: 0.08, scale: 0.9 }
          }
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute h-48 w-48 rounded-full bg-radial from-[#F5EBDD] via-[#F2B134] to-transparent blur-xl"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Ticking Midnight Clock */}
          <span className="font-display text-5xl tracking-[0.18em] text-[#F2B134] sm:text-6xl">
            {clockText}
          </span>
          <span className="mt-1 font-sans text-[10px] uppercase tracking-[0.34em] text-[#F5EBDD]/55">
            P.M. · Dark Bedroom
          </span>

          {/* Face-down phone silhouette */}
          <div className="mt-6 flex items-center gap-3">
            <div className="h-3.5 w-20 rounded-full border border-[#F2B134]/40 bg-[#121936] shadow-[0_0_18px_rgba(242,177,52,0.18)]" />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-6 max-w-md font-serif text-xl italic text-[#F5EBDD] sm:text-2xl"
          >
            “I am turning sixteen tomorrow.”
          </motion.p>

          <button
            type="button"
            onClick={finishIntro}
            className="mt-8 rounded-full border border-[rgba(240,210,160,0.3)] px-5 py-2 font-sans text-[10px] uppercase tracking-[0.25em] text-[#F0D2A0]/80 transition-colors hover:border-[#F2B134] hover:text-[#F2B134]"
          >
            Skip
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
