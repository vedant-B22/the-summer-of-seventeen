"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSite } from "@/components/providers/SiteContext";

gsap.registerPlugin(ScrollTrigger);

const BLUEPRINT_NODES = ["SCHOOL", "FRIENDS", "LOVE", "SUCCESS"];

export function StoryBlueprint() {
  const sectionRef = useRef<HTMLElement>(null);
  const [cracked, setCracked] = useState(false);
  const { reducedMotion } = useSite();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 40%",
        end: "bottom 40%",
        onEnter: () => setCracked(true),
        onLeaveBack: () => setCracked(false),
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="blueprint"
      ref={sectionRef}
      aria-label="Chapter I — The Blueprint"
      className="relative flex min-h-[82svh] flex-col items-center justify-center overflow-hidden bg-[#0B1026] px-6 py-24 text-[#F5EBDD]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(191,217,232,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(191,217,232,0.06) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <span className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#BFD9E8]">
          I · The Blueprint
        </span>

        {/* Architect Blueprint Boxes */}
        <div
          className={`mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 transition-all duration-700 ${
            cracked ? "opacity-40 scale-[0.98]" : "opacity-100"
          }`}
        >
          {BLUEPRINT_NODES.map((label, idx) => (
            <div
              key={label}
              className="relative rounded-lg border border-dashed border-[#BFD9E8]/45 bg-[#0B1026]/70 px-4 py-6"
            >
              <span className="font-sans text-[10px] tracking-[0.22em] text-[#BFD9E8]/60">
                0{idx + 1}
              </span>
              <p className="mt-1 font-display text-xl tracking-[0.18em] text-[#BFD9E8]">
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* Crack SVG + Veer's Handwriting Breaking Through */}
        <div className="relative mt-12">
          <svg
            viewBox="0 0 420 36"
            fill="none"
            aria-hidden="true"
            className="mx-auto h-8 w-72 sm:w-96 text-[#E4673B]"
          >
            <path
              d="M12 18 L92 14 L145 25 L210 9 L275 24 L340 12 L408 20"
              stroke="currentColor"
              strokeWidth="1.6"
              className={cracked ? "animate-draw-stroke" : "opacity-30"}
            />
          </svg>

          <h2 className="mt-4 font-handwritten text-3xl text-[#F2B134] sm:text-5xl">
            “Who made this Blueprint?”
          </h2>
          <p className="mt-4 font-serif text-lg italic text-[#F5EBDD]/80">
            Who set the rules, the punishments, the sequence, the manner?
          </p>
        </div>
      </div>
    </section>
  );
}
