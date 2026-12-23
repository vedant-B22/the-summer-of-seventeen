"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

export function ThreeAmKnock() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const {
    soundEnabled,
    toggleSound,
    playKnockSound,
    reducedMotion,
    setCursorMode,
  } = useSite();
  const [knocks, setKnocks] = useState(0);
  const [doorOpened, setDoorOpened] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Pause offscreen rain canvas using IntersectionObserver
  useEffect(() => {
    if (!sectionRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !isVisible || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const dropCount = window.innerWidth < 640 ? 45 : 95;
    const drops = Array.from({ length: dropCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: 14 + Math.random() * 24,
      speed: 8 + Math.random() * 7,
      alpha: 0.12 + Math.random() * 0.25,
    }));

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 1;
      for (const d of drops) {
        ctx.strokeStyle = `rgba(191, 217, 232, ${d.alpha})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 2.5, d.y + d.len);
        ctx.stroke();
        d.y += d.speed;
        d.x -= 1;
        if (d.y > canvas.height) {
          d.y = -d.len;
          d.x = Math.random() * canvas.width;
        }
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion, isVisible]);

  const handleDoorTap = () => {
    playKnockSound();
    setKnocks((k) => k + 1);
    setDoorOpened(true);
  };

  return (
    <section
      id="three-am"
      ref={sectionRef}
      aria-label="2:57 A.M. — Rain on glass"
      className={`relative flex min-h-[88svh] w-full flex-col items-center justify-center overflow-hidden px-6 py-24 transition-colors duration-1000 ${
        doorOpened ? "bg-[#2A190C]" : "bg-[#0B1026]"
      } text-[#F5EBDD]`}
    >
      {/* Rain Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-1000 ${
          doorOpened ? "opacity-20" : "opacity-90"
        }`}
      />

      {/* Warm room glow when opened */}
      {doorOpened && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-radial from-[#F2B134]/22 via-transparent to-transparent"
        />
      )}

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#BFD9E8]">
          2:57 A.M. · Rain on Glass
        </span>

        <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide text-[#F5EBDD] sm:text-6xl">
          {doorOpened ? "The room warms." : "Three knocks in the rain."}
        </h2>

        <p className="mt-3 font-serif text-lg italic text-[#F0D2A0]">
          “Veer, open the door.”
        </p>

        {/* Sound & Skip controls */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={toggleSound}
            className="inline-flex items-center gap-2 rounded-full border border-[#BFD9E8]/30 bg-[#0B1026]/80 px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[#BFD9E8] transition-colors hover:border-[#F2B134] hover:text-[#F5EBDD]"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#F2B134]" />
                Sound: On
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                Sound: Off
              </>
            )}
          </button>

          {!doorOpened && !skipped && (
            <button
              type="button"
              onClick={() => setSkipped(true)}
              className="rounded-full border border-[rgba(240,210,160,0.28)] px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[#F0D2A0]/80 transition-colors hover:border-[#F2B134] hover:text-[#F2B134]"
            >
              Skip
            </button>
          )}
        </div>

        {/* Interactive 2:57 A.M. Door */}
        <motion.button
          type="button"
          onClick={handleDoorTap}
          onMouseEnter={() => setCursorMode("open")}
          onMouseLeave={() => setCursorMode("default")}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
          animate={
            knocks > 0 && !reducedMotion
              ? { x: [0, -3, 3, -2, 0] }
              : undefined
          }
          transition={{ duration: 0.25 }}
          aria-label="Tap to open the 2:57 a.m. door"
          className={`group relative mt-10 flex h-68 w-44 flex-col items-center justify-between rounded-t-sm border-2 p-5 shadow-2xl transition-all duration-700 ${
            doorOpened
              ? "border-[#F2B134] bg-gradient-to-b from-[#4B2C11] to-[#241408]"
              : "border-[#E8A24A]/60 bg-gradient-to-b from-[#131C3A] to-[#0B1026]"
          }`}
        >
          <div className="h-22 w-full rounded-xs border border-[#BFD9E8]/15 bg-black/25" />
          <div className="flex w-full items-center justify-end pr-1">
            <span className="h-3 w-3 rounded-full bg-[#F2B134] shadow-[0_0_12px_#F2B134]" />
          </div>
          <div className="h-22 w-full rounded-xs border border-[#BFD9E8]/15 bg-black/25" />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 left-1/2 h-4 w-[115%] -translate-x-1/2 rounded-full bg-[#F2B134]/65 blur-md animate-pulse"
          />
          <span className="absolute -bottom-9 font-sans text-[10px] uppercase tracking-[0.24em] text-[#F2B134]">
            {doorOpened ? "Door opened" : "Tap to open"}
          </span>
        </motion.button>

        <AnimatePresence>
          {(doorOpened || skipped) && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-14 max-w-xl font-serif text-lg italic text-[#F5EBDD]/85"
            >
              Some knocks change the temperature of an entire night. Keep
              scrolling to meet the people behind them.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
