"use client";

import React, { useEffect, useState } from "react";

const CHAPTER_STOPS = [
  { id: "blueprint", roman: "I", title: "The Blueprint", sky: "#0B1026" },
  {
    id: "camp",
    roman: "II",
    title: "The 1st Strange Summer",
    sky: "#1F3D36",
  },
  {
    id: "earth-art",
    roman: "III",
    title: "The Life Within Art",
    sky: "#F2B134",
  },
  {
    id: "three-am",
    roman: "IV",
    title: "The Imperfect Perfect",
    sky: "#0B1424",
  },
  {
    id: "lamour",
    roman: "V",
    title: "L'amour de Ma Vie",
    sky: "#E4673B",
  },
  { id: "notebook", roman: "VI", title: "People & You", sky: "#F5EBDD" },
];

export function ChapterRail() {
  const [activeId, setActiveId] = useState("blueprint");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.55;
      for (let i = CHAPTER_STOPS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTER_STOPS[i].id);
        if (el && el.offsetTop <= y) {
          setActiveId(CHAPTER_STOPS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current =
    CHAPTER_STOPS.find((c) => c.id === activeId) ?? CHAPTER_STOPS[0];

  return (
    <aside
      aria-label="Chapter progress rail"
      className="group/rail pointer-events-auto fixed top-1/2 left-3 z-[55] hidden -translate-y-1/2 xl:flex flex-col gap-3 rounded-2xl border border-[rgba(240,210,160,0.18)] bg-[#120D09]/78 px-2.5 py-3.5 backdrop-blur-md transition-all duration-300"
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-0.5 h-2 w-2 rounded-full transition-colors duration-700"
        style={{
          backgroundColor: current.sky,
          boxShadow: `0 0 12px ${current.sky}`,
        }}
      />
      {CHAPTER_STOPS.map((ch) => {
        const active = ch.id === activeId;
        return (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            aria-label={`${ch.roman} · ${ch.title}`}
            className={`flex items-center gap-2 transition-opacity ${
              active ? "opacity-100" : "opacity-50 hover:opacity-90"
            }`}
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full transition-transform"
              style={{
                backgroundColor: active ? ch.sky : "#F0D2A0",
                transform: active ? "scale(1.35)" : "scale(1)",
              }}
            />
            <span className="hidden max-w-[140px] truncate font-sans text-[9px] uppercase tracking-[0.16em] text-[#F5EBDD] group-hover/rail:inline-block">
              {ch.roman} · {ch.title}
            </span>
          </a>
        );
      })}
    </aside>
  );
}
