"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

interface CharacterCardData {
  id: string;
  role: string;
  name: string;
  description: string;
  quote: string;
  silhouette:
    | "veer"
    | "dog"
    | "dad"
    | "mom"
    | "therapist"
    | "aneesa"
    | "steve"
    | "friends"
    | "vidya";
  accent: string;
}

const CHARACTERS: CharacterCardData[] = [
  {
    id: "veer",
    role: "The Narrator",
    name: "Veer",
    description: "Almost sixteen. More questions than friends.",
    quote: "Who wrote the rules?",
    silhouette: "veer",
    accent: "#F2B134",
  },
  {
    id: "max",
    role: "The Alarm Clock",
    name: "Max",
    description: "His dog, and his alarm clock.",
    quote: "Bedsheets are not safe.",
    silhouette: "dog",
    accent: "#E4673B",
  },
  {
    id: "dad",
    role: "Midnight Call",
    name: "Dad",
    description: "Far away, but always calls at midnight.",
    quote: "Wait for it.",
    silhouette: "dad",
    accent: "#F2B134",
  },
  {
    id: "mom",
    role: "Home Base",
    name: "Mom",
    description: "Makes the cake, the pancakes and the decisions.",
    quote: "You're going to camp.",
    silhouette: "mom",
    accent: "#F0D2A0",
  },
  {
    id: "dr-lavanya",
    role: "The Quiet Room",
    name: "Dr. Lavanya",
    description: "The therapist who asks better questions.",
    quote: "Who told you happiness has a timetable?",
    silhouette: "therapist",
    accent: "#BFD9E8",
  },
  {
    id: "aneesa",
    role: "Next Door",
    name: "Aneesa",
    description: "The neighbour with an opinion on everything.",
    quote: "Open the door.",
    silhouette: "aneesa",
    accent: "#BFD9E8",
  },
  {
    id: "steve",
    role: "The Spark",
    name: "Steve",
    description: "Loud, and impossible to refuse.",
    quote: "BROOOOO.",
    silhouette: "steve",
    accent: "#E4673B",
  },
  {
    id: "noah-jimmy",
    role: "Camp Company",
    name: "Noah and Jimmy",
    description: "One argues, one quietly notices.",
    quote: "Camp comes with company.",
    silhouette: "friends",
    accent: "#F2B134",
  },
  {
    id: "vidya",
    role: "An Ordinary Thursday",
    name: "Vidya",
    description: "A late entry on an ordinary Thursday.",
    quote: "Do you have an extra pen?",
    silhouette: "vidya",
    accent: "#F0D2A0",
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
      className="h-28 w-24 opacity-90"
      fill="none"
      aria-hidden="true"
    >
      {type === "dog" ? (
        <g fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.4">
          <ellipse cx="60" cy="86" rx="28" ry="18" />
          <circle cx="84" cy="58" r="13" />
          <path d="M78 46 L72 34 L82 44 Z" />
          <path d="M32 82 Q18 68 24 58" strokeLinecap="round" />
          <line x1="42" y1="100" x2="42" y2="126" />
          <line x1="78" y1="100" x2="78" y2="126" />
        </g>
      ) : type === "friends" ? (
        <g fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.3">
          <circle cx="40" cy="46" r="13" />
          <path d="M18 124 C18 86, 62 86, 62 124 Z" />
          <circle cx="80" cy="46" r="13" />
          <path d="M58 124 C58 86, 102 86, 102 124 Z" />
        </g>
      ) : type === "vidya" ? (
        <g fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.4">
          <circle cx="60" cy="42" r="15" />
          <path d="M32 128 C34 82, 86 82, 88 128 Z" />
          <line x1="86" y1="36" x2="102" y2="20" strokeLinecap="round" />
        </g>
      ) : (
        <g fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.4">
          <circle cx="60" cy="40" r="16" />
          <path d="M30 128 C30 82, 90 82, 90 128 Z" />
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
        aria-label={`${card.name} — tap to flip for quote`}
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
          transformStyle: "preserve-3d",
        }}
        className="relative h-[400px] w-[280px] sm:w-[300px] rounded-2xl text-left transition-transform duration-500 ease-out"
      >
        {/* Front Face */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-6 backdrop-blur-xl shadow-xl"
        >
          <div className="flex items-center justify-between">
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2B134]">
              {card.role}
            </span>
            <RotateCw className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          </div>

          <div className="my-3 flex items-center justify-center">
            <CharacterSilhouette type={card.silhouette} accent={card.accent} />
          </div>

          <div>
            <h3 className="font-display text-2xl font-semibold text-[#F0D2A0]">
              {card.name}
            </h3>
            <p className="mt-2 font-serif text-base leading-relaxed text-[#F5EBDD]/85">
              {card.description}
            </p>
          </div>
        </div>

        {/* Back Face */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#F2B134]/40 bg-[#1A130E] p-7 text-center text-[#F5EBDD] shadow-xl"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#F2B134]">
            {card.name}
          </span>
          <p className="mt-4 font-serif text-2xl italic leading-relaxed text-[#F0D2A0]">
            “{card.quote}”
          </p>
          <span className="mt-6 font-sans text-[10px] uppercase tracking-[0.2em] text-[#F5EBDD]/55">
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
      className="relative w-full overflow-hidden py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#F2B134]">
          The Cast
        </span>
        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-4xl font-semibold tracking-wide text-[#F0D2A0] sm:text-5xl">
            Meet Veer &amp; Company
          </h2>
          <p className="max-w-sm font-serif text-base text-[#F5EBDD]/80">
            Scroll horizontally and tap any card to flip for their line.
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
