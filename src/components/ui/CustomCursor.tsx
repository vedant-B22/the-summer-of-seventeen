"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSite } from "@/components/providers/SiteContext";

export function CustomCursor() {
  const { cursorMode, reducedMotion } = useSite();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (reducedMotion) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const initId = requestAnimationFrame(() => setEnabled(true));
    document.body.classList.add("custom-cursor-active");

    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      if (!visible) setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.16;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(initId);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, visible]);

  if (!enabled || reducedMotion) return null;

  const isExpanded = cursorMode !== "default";
  const label =
    cursorMode === "drag" ? "DRAG" : cursorMode === "open" ? "OPEN" : "";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[95] transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Amber core dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#E8A33D] transition-transform duration-150 ${
          label ? "scale-0" : "scale-100"
        }`}
      />
      {/* Trailing ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border border-[#E8A33D]/80 transition-[width,height,margin,background-color,border-color] duration-200 ${
          label
            ? "-ml-8 -mt-8 h-16 w-16 bg-[#E8A33D]/90 text-[#1A1008] border-[#E8A33D]"
            : isExpanded
              ? "-ml-6 -mt-6 h-12 w-12 bg-[#E8A33D]/15 border-[#E8A33D]"
              : "-ml-4 -mt-4 h-8 w-8 bg-transparent"
        }`}
      >
        {label && (
          <span className="font-sans text-[10px] font-semibold tracking-[0.18em]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
