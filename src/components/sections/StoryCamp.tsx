"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
      className="relative flex min-h-[88svh] flex-col items-center justify-start overflow-hidden bg-[#0D1E1A] px-6 pt-24 pb-16 text-[#F5EBDD]"
    >
      {/* Illustrated Camp Bonfire Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/assets/camp-bonfire.jpg"
          alt="Friends gathered around a campfire in the pines beside a misty river under the stars"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1026] via-[#0D1E1A]/45 to-[#120D09]" />
      </div>

      {/* Rising Bonfire Embers */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      <div className="relative z-20 mx-auto max-w-3xl text-center">
        <span className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#F2B134]">
          II · The 1st Strange Summer
        </span>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide text-[#F5EBDD] sm:text-6xl">
          Camp in the Pines
        </h2>
        <p className="mt-5 font-serif text-xl leading-relaxed text-[#F5EBDD]/92 drop-shadow-md sm:text-2xl">
          Layered mist over the river, sparks rising into the dark, and three
          friends who refuse to leave Veer alone.
        </p>
      </div>
    </section>
  );
}
