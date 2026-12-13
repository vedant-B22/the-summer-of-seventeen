"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Moon } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

export function ThreeAmKnock() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { soundEnabled, toggleSound, playKnockSound, toggleTheme, theme, reducedMotion, setCursorMode } =
    useSite();
  const [knockCount, setKnockCount] = useState(0);
  const [revealed, setRevealed] = useState(false);

  // Rain streaks on canvas
  useEffect(() => {
    if (reducedMotion || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const drops = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: 16 + Math.random() * 26,
      speed: 9 + Math.random() * 7,
      alpha: 0.1 + Math.random() * 0.28,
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
  }, [reducedMotion]);

  const handleKnock = () => {
    playKnockSound();
    setKnockCount((c) => c + 1);
    setRevealed(true);
  };

  return (
    <section
      id="three-am"
      aria-label="The 3 A.M. Knock"
      className="relative flex min-h-[95svh] w-full flex-col items-center justify-center overflow-hidden bg-[#0B1424] px-6 py-28 text-[#FFF4D9]"
    >
      {/* Rain Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Window-glass droplets overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(191,217,232,0.5) 1px, transparent 2.5px), radial-gradient(circle at 72% 45%, rgba(191,217,232,0.4) 1.5px, transparent 3px), radial-gradient(circle at 44% 72%, rgba(191,217,232,0.45) 1px, transparent 2px), radial-gradient(circle at 85% 22%, rgba(191,217,232,0.4) 1.2px, transparent 2.5px)",
          backgroundSize: "220px 220px",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <span className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#BFD9E8]">
          3:00 A.M. · Rain Night
        </span>

        <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide text-[#FFF4D9] sm:text-6xl">
          Someone is at the door.
        </h2>

        <p className="mt-4 max-w-xl font-serif text-lg text-[#BFD9E8]/85">
          Tap or hover the door to answer. Turn on sound if you want to hear
          the rain-soaked wood.
        </p>

        {/* Controls row */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={toggleSound}
            className="inline-flex items-center gap-2 rounded-full border border-[#BFD9E8]/30 bg-[#101D33]/80 px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[#BFD9E8] transition-colors hover:border-[#E8A33D] hover:text-[#FFF4D9]"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#E8A33D]" />
                Knock Sound: On
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                Knock Sound: Muted
              </>
            )}
          </button>

          <button
            type="button"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#E8A33D]/35 bg-[#101D33]/80 px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[#E8A33D] transition-colors hover:bg-[#E8A33D]/15"
          >
            <Moon className="h-3.5 w-3.5" />
            {theme === "3am"
              ? "Return to Golden Hour"
              : "Switch Site to 3 A.M. Mode"}
          </button>
        </div>

        {/* Interactive Door with pulsing warm light underneath */}
        <motion.button
          type="button"
          onClick={handleKnock}
          onMouseEnter={() => {
            setCursorMode("open");
          }}
          onMouseLeave={() => setCursorMode("default")}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
          animate={
            knockCount > 0 && !reducedMotion
              ? { x: [0, -3, 3, -2, 0] }
              : undefined
          }
          transition={{ duration: 0.28 }}
          aria-label="Knock on the 3 a.m. door to reveal a quote"
          className="group relative mt-12 flex h-72 w-44 flex-col items-center justify-between rounded-t-sm border-2 border-[#A65A0A]/70 bg-gradient-to-b from-[#151F33] to-[#0D1422] p-5 shadow-2xl transition-colors hover:border-[#E8A33D]"
        >
          {/* Door panels */}
          <div className="h-24 w-full rounded-xs border border-[#BFD9E8]/15 bg-[#0B1424]/60" />
          <div className="flex w-full items-center justify-end pr-1">
            <span className="h-3 w-3 rounded-full bg-[#E8A33D] shadow-[0_0_12px_#E8A33D]" />
          </div>
          <div className="h-24 w-full rounded-xs border border-[#BFD9E8]/15 bg-[#0B1424]/60" />

          {/* Pulsing warm light at the bottom threshold */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 left-1/2 h-4 w-[115%] -translate-x-1/2 rounded-full bg-[#E8A33D]/65 blur-md animate-pulse"
          />

          <span className="absolute -bottom-9 font-sans text-[10px] uppercase tracking-[0.24em] text-[#E8A33D]">
            {revealed ? "Knock again" : "Tap to knock"}
          </span>
        </motion.button>

        {/* Revealed Quote */}
        <AnimatePresence mode="wait">
          {revealed && (
            <motion.blockquote
              key={knockCount}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55 }}
              className="mt-16 max-w-2xl rounded-2xl border border-[#BFD9E8]/20 bg-[#101D33]/75 p-7 backdrop-blur-md"
            >
              <p className="font-serif text-xl italic leading-relaxed text-[#FFF4D9] sm:text-2xl">
                “TODO: Replace with a real 3 a.m. rain-door quote from The
                Summer of Seventeen.”
              </p>
              <footer className="mt-4 font-sans text-[11px] uppercase tracking-[0.22em] text-[#E8A33D]">
                — Placeholder Excerpt · Chapter TODO
              </footer>
            </motion.blockquote>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
