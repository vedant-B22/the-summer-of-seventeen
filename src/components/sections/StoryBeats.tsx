"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSite } from "@/components/providers/SiteContext";

gsap.registerPlugin(ScrollTrigger);

const BEATS = [
  {
    id: "beat-1",
    eyebrow: "Chapter I · The Questions",
    text: "He has a dog who understands him, a father who always calls at midnight (almost always), and a head full of questions nobody ever answered. Who wrote the rules? And why does everyone else seem to have received the handbook?",
    bgClass: "from-[#8F4C08] via-[#4D2908] to-[#26160A]",
    visual: "midnight-call",
  },
  {
    id: "beat-2",
    eyebrow: "Chapter II · One Strange Summer",
    text: "Then comes one strange summer: a camp in the pines, three friends who refuse to leave him alone, a girl who knocks on his door at 3 a.m. in the rain, and another who becomes, for a while, the entire world.",
    bgClass: "from-[#26160A] via-[#1A1008] to-[#0F1624]",
    visual: "pines",
  },
  {
    id: "beat-3",
    eyebrow: "Chapter III · The Silence",
    text: "Funny, tender and unafraid of silence, The Summer of Seventeen is a coming-of-age novel for anyone who is still figuring it out, or has forgotten that nobody ever did.",
    bgClass: "from-[#0F1624] via-[#0B1424] to-[#080F1C]",
    visual: "rain",
  },
];

function BeatRainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useSite();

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

    const drops = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: 14 + Math.random() * 22,
      speed: 7 + Math.random() * 6,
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
        ctx.lineTo(d.x - 2, d.y + d.len);
        ctx.stroke();
        d.y += d.speed;
        d.x -= 0.8;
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

  if (reducedMotion) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
    />
  );
}

export function StoryBeats() {
  const containerRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useSite();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".story-beat-panel");
      panels.forEach((panel) => {
        const words = panel.querySelectorAll(".beat-word");
        gsap.fromTo(
          words,
          { opacity: 0.18, y: 12 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.04,
            ease: "power2.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 68%",
              end: "center 42%",
              scrub: 0.6,
            },
          }
        );

        const pines = panel.querySelectorAll(".pine-silhouette");
        if (pines.length) {
          gsap.fromTo(
            pines,
            { xPercent: (i) => (i === 0 ? -18 : 18), opacity: 0.1 },
            {
              xPercent: 0,
              opacity: 0.35,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="story"
      ref={containerRef}
      aria-label="The Story"
      className="relative w-full text-[#FFF4D9]"
    >
      {BEATS.map((beat) => (
        <div
          key={beat.id}
          className={`story-beat-panel relative flex min-h-[88svh] w-full items-center justify-center overflow-hidden bg-gradient-to-b ${beat.bgClass} px-6 py-24`}
        >
          {/* Ambient Visuals per Beat */}
          {beat.visual === "midnight-call" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute h-64 w-64 animate-ping rounded-full border border-[#E8A33D]/20 [animation-duration:3.5s]" />
                <span className="absolute h-96 w-96 rounded-full border border-[#E8A33D]/10" />
                <span className="font-display text-7xl sm:text-9xl tracking-widest text-[#E8A33D]/[0.07] select-none">
                  12:00 AM
                </span>
              </div>
            </div>
          )}

          {beat.visual === "pines" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <svg
                viewBox="0 0 300 400"
                className="pine-silhouette absolute bottom-0 -left-10 h-[75%] w-auto text-[#0A0805]"
                fill="currentColor"
              >
                <polygon points="80,40 20,180 55,180 10,300 45,300 0,400 160,400 115,300 150,300 105,180 140,180" />
                <polygon points="200,110 155,230 180,230 140,340 170,340 135,400 265,400 230,340 260,340 220,230 245,230" />
              </svg>
              <svg
                viewBox="0 0 300 400"
                className="pine-silhouette absolute bottom-0 -right-10 h-[75%] w-auto text-[#0A0805]"
                fill="currentColor"
              >
                <polygon points="220,30 150,180 185,180 140,300 175,300 130,400 300,400 265,300 295,300 250,180 285,180" />
              </svg>
            </div>
          )}

          {beat.visual === "rain" && <BeatRainCanvas />}

          {/* Beat Copy */}
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <p className="mb-6 font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#E8A33D]">
              {beat.eyebrow}
            </p>
            <p className="font-serif text-2xl leading-[1.65] text-[#FFF4D9] sm:text-3xl md:text-4xl">
              {beat.text.split(" ").map((word, wIdx) => (
                <span key={wIdx} className="beat-word inline-block mr-[0.28em]">
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
