"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSite } from "@/components/providers/SiteContext";

export function StoryCamp() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { reducedMotion } = useSite();

  useEffect(() => {
    if (!sectionRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // Rising bonfire embers (paused when offscreen)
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

    const count = window.innerWidth < 640 ? 28 : 56;
    const embers = Array.from({ length: count }, () => ({
      x: canvas.width * 0.5 + (Math.random() - 0.5) * 140,
      y: canvas.height * 0.85 + Math.random() * 60,
      r: 1.2 + Math.random() * 2.4,
      vy: 0.8 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.6,
      alpha: 0.4 + Math.random() * 0.55,
    }));

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const e of embers) {
        ctx.fillStyle = `rgba(242, 177, 52, ${e.alpha})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
        e.y -= e.vy;
        e.x += e.vx + Math.sin(e.y * 0.03) * 0.35;
        e.alpha -= 0.0022;
        if (e.y < canvas.height * 0.2 || e.alpha <= 0) {
          e.x = canvas.width * 0.5 + (Math.random() - 0.5) * 110;
          e.y = canvas.height * 0.88;
          e.alpha = 0.45 + Math.random() * 0.5;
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

  return (
    <section
      id="camp"
      ref={sectionRef}
      aria-label="Chapter II — The 1st Strange Summer"
      className="relative flex min-h-[85svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0B1026] via-[#1F3D36] to-[#120D09] px-6 py-24 text-[#F5EBDD]"
    >
      {/* Layered Pine Silhouettes & River Mist */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-56 w-full text-[#0D1E1A]"
        fill="currentColor"
      >
        <path d="M0,320 L0,180 L45,110 L90,180 L130,95 L175,180 L220,130 L265,200 L340,220 L420,210 L520,240 L640,235 L760,240 L880,220 L980,230 L1080,190 L1140,120 L1195,190 L1250,90 L1310,180 L1365,115 L1440,195 L1440,320 Z" />
      </svg>

      {/* Bonfire Glow + Friend Silhouettes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-radial from-[#F2B134]/65 via-[#E4673B]/35 to-transparent blur-2xl"
      />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <span className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#F2B134]">
          II · The 1st Strange Summer
        </span>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide text-[#F5EBDD] sm:text-6xl">
          Camp in the Pines
        </h2>
        <p className="mt-5 font-serif text-xl leading-relaxed text-[#F5EBDD]/88 sm:text-2xl">
          Layered mist over the river, sparks rising into the dark, and three
          friends who refuse to leave Veer alone.
        </p>

        {/* Silhouettes around the fire */}
        <div
          aria-hidden="true"
          className="mt-12 flex items-end justify-center gap-6 opacity-80"
        >
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="flex flex-col items-center">
              <span className="h-6 w-6 rounded-full bg-[#090F0E]" />
              <span className="mt-1 h-10 w-9 rounded-t-2xl bg-[#090F0E]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
