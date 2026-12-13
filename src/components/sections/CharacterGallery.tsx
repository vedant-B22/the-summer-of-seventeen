"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

interface CharacterCardData {
  id: string;
  role: string;
  nameTodo: string;
  descTodo: string;
  teaserTodo: string;
  silhouette: "veer" | "dog" | "friends" | "rain-girl" | "world-girl";
  accent: string;
}

const CHARACTERS: CharacterCardData[] = [
  {
    id: "veer",
    role: "The Narrator",
    nameTodo: "Veer",
    descTodo:
      "TODO: Add 1-2 line character description for Veer (still figuring out the unwritten rules at sixteen/seventeen).",
    teaserTodo: "TODO: Add spoiler-free one-line teaser for Veer.",
    silhouette: "veer",
    accent: "#E8A33D",
  },
  {
    id: "dog",
    role: "The Confidant",
    nameTodo: "TODO: Veer's Dog (Name)",
    descTodo:
      "TODO: Add description for the dog who understands Veer better than most people do.",
    teaserTodo: "TODO: Add one-line teaser about Veer's dog.",
    silhouette: "dog",
    accent: "#A65A0A",
  },
  {
    id: "friends",
    role: "The Trio",
    nameTodo: "TODO: The Three Friends (Names)",
    descTodo:
      "TODO: Add description for the three friends who refuse to leave Veer alone during one strange summer.",
    teaserTodo: "TODO: Add one-line teaser about the three friends.",
    silhouette: "friends",
    accent: "#E8A33D",
  },
  {
    id: "rain-girl",
    role: "3:00 A.M.",
    nameTodo: "TODO: The Girl in the Rain (Name)",
    descTodo:
      "TODO: Add description for the girl who knocks on his door at 3 a.m. in the rain.",
    teaserTodo: "TODO: Add spoiler-free one-line teaser for the 3 a.m. knock.",
    silhouette: "rain-girl",
    accent: "#BFD9E8",
  },
  {
    id: "world-girl",
    role: "The Orbit",
    nameTodo: "TODO: The Girl Who Becomes the Entire World (Name)",
    descTodo:
      "TODO: Add description for the girl who becomes, for a while, the entire world.",
    teaserTodo: "TODO: Add spoiler-free one-line teaser.",
    silhouette: "world-girl",
    accent: "#E8A33D",
  },
];

function CharacterSilhouette({
  type,
  accent,
}: {
  type: CharacterCardData["silhouette"];
  accent: string;
}) {
  return (
    <svg
      viewBox="0 0 120 140"
      className="h-32 w-28 opacity-85"
      fill="none"
      aria-hidden="true"
    >
      {type === "veer" && (
        <g fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.4">
          <circle cx="60" cy="38" r="16" />
          <path d="M30 128 C30 82, 90 82, 90 128 Z" />
        </g>
      )}
      {type === "dog" && (
        <g fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.4">
          <ellipse cx="60" cy="86" rx="28" ry="18" />
          <circle cx="84" cy="58" r="13" />
          <path d="M78 46 L72 34 L82 44 Z" />
          <path d="M32 82 Q18 68 24 58" strokeLinecap="round" />
          <line x1="42" y1="100" x2="42" y2="126" />
          <line x1="78" y1="100" x2="78" y2="126" />
        </g>
      )}
      {type === "friends" && (
        <g fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.3">
          <circle cx="32" cy="48" r="11" />
          <path d="M16 124 C16 88, 48 88, 48 124 Z" />
          <circle cx="60" cy="40" r="12" />
          <path d="M42 124 C42 82, 78 82, 78 124 Z" />
          <circle cx="88" cy="48" r="11" />
          <path d="M72 124 C72 88, 104 88, 104 124 Z" />
        </g>
      )}
      {type === "rain-girl" && (
        <g fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.4">
          <circle cx="60" cy="42" r="15" />
          <path d="M32 128 C34 82, 86 82, 88 128 Z" />
          <line x1="25" y1="14" x2="20" y2="34" strokeOpacity="0.6" />
          <line x1="95" y1="20" x2="90" y2="42" strokeOpacity="0.6" />
        </g>
      )}
      {type === "world-girl" && (
        <g fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.4">
          <circle cx="60" cy="42" r="15" />
          <path d="M32 128 C34 82, 86 82, 88 128 Z" />
          <circle
            cx="60"
            cy="64"
            r="46"
            fill="none"
            strokeDasharray="4 5"
            strokeOpacity="0.55"
          />
        </g>
      )}
    </svg>
  );
}

function CharacterCard({ card }: { card: CharacterCardData }) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { reducedMotion, setCursorMode } = useSite();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 12, ry: px * 12 });
  };

  return (
    <div
      className="snap-center shrink-0 [perspective:1100px]"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setCursorMode("pointer")}
      onMouseLeave={() => {
        setCursorMode("default");
        setTilt({ rx: 0, ry: 0 });
      }}
    >
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={`${card.nameTodo} — click to flip for teaser`}
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
          transformStyle: "preserve-3d",
        }}
        className="relative h-[430px] w-[290px] sm:w-[310px] rounded-2xl text-left transition-transform duration-500 ease-out"
      >
        {/* Front Face */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-6 backdrop-blur-xl shadow-xl"
        >
          <div className="flex items-center justify-between">
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#E8A33D]">
              {card.role}
            </span>
            <RotateCw className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          </div>

          <div className="my-4 flex items-center justify-center">
            <CharacterSilhouette type={card.silhouette} accent={card.accent} />
          </div>

          <div>
            <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              {card.nameTodo}
            </h3>
            <p className="mt-2 font-serif text-sm leading-relaxed text-[var(--text-secondary)]">
              {card.descTodo}
            </p>
          </div>
        </div>

        {/* Back Face */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#E8A33D]/40 bg-[#1A1008] p-7 text-center text-[#FFF4D9] shadow-xl"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#E8A33D]">
            One-Line Teaser
          </span>
          <p className="mt-4 font-serif text-xl italic leading-relaxed">
            “{card.teaserTodo}”
          </p>
          <span className="mt-6 font-sans text-[10px] uppercase tracking-[0.2em] text-[#FFF4D9]/55">
            Tap to flip back
          </span>
        </div>
      </motion.button>
    </div>
  );
}

export function CharacterGallery() {
  const { setCursorMode } = useSite();

  return (
    <section
      id="characters"
      aria-label="Meet Veer and Friends"
      className="relative w-full overflow-hidden py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#E8A33D]">
          The Cast
        </span>
        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-4xl font-semibold tracking-wide text-[var(--text-primary)] sm:text-5xl">
            Meet Veer &amp; Friends
          </h2>
          <p className="max-w-sm font-serif text-base text-[var(--text-secondary)]">
            Scroll horizontally and tap any card to flip for a spoiler-free
            teaser.
          </p>
        </div>
      </div>

      {/* Horizontal Scroll Gallery */}
      <div
        onMouseEnter={() => setCursorMode("drag")}
        onMouseLeave={() => setCursorMode("default")}
        className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-8 pt-4 sm:px-[max(1.5rem,calc((100vw-72rem)/2))]"
      >
        {CHARACTERS.map((card) => (
          <CharacterCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}
