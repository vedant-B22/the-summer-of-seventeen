"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

interface CharacterCardData {
  id: string;
  role: string;
  name: string;
  description: string;
  quote: string;
  images: string[];
}

const CHARACTERS: CharacterCardData[] = [
  {
    id: "veer",
    role: "The Narrator",
    name: "Veer",
    description: "Almost sixteen. More questions than friends.",
    quote: "Who wrote the rules?",
    images: ["/assets/cast/veer.jpg"],
  },
  {
    id: "max",
    role: "The Alarm Clock",
    name: "Max",
    description: "His dog, and his alarm clock.",
    quote: "Bedsheets are not safe.",
    images: ["/assets/cast/max.jpg"],
  },
  {
    id: "dad",
    role: "Midnight Call",
    name: "Dad",
    description: "Far away, but always calls at midnight.",
    quote: "Wait for it.",
    images: ["/assets/cast/dad.jpg"],
  },
  {
    id: "mom",
    role: "Home Base",
    name: "Mom",
    description: "Makes the cake, the pancakes and the decisions.",
    quote: "You're going to camp.",
    images: ["/assets/cast/mom.jpg"],
  },
  {
    id: "dr-lavanya",
    role: "The Quiet Room",
    name: "Dr. Lavanya",
    description: "The therapist who asks better questions.",
    quote: "Who told you happiness has a timetable?",
    images: ["/assets/cast/dr-lavanya.jpg"],
  },
  {
    id: "aneesa",
    role: "Next Door",
    name: "Aneesa",
    description: "The neighbour with an opinion on everything.",
    quote: "Open the door.",
    images: ["/assets/cast/aneesa.jpg"],
  },
  {
    id: "steve",
    role: "The Spark",
    name: "Steve",
    description: "Loud, and impossible to refuse.",
    quote: "BROOOOO.",
    images: ["/assets/cast/steve.jpg"],
  },
  {
    id: "noah-jimmy",
    role: "Camp Company",
    name: "Noah and Jimmy",
    description: "One argues, one quietly notices.",
    quote: "Camp comes with company.",
    images: ["/assets/cast/noah.jpg", "/assets/cast/jimmy.jpg"],
  },
  {
    id: "vidya",
    role: "An Ordinary Thursday",
    name: "Vidya",
    description: "A late entry on an ordinary Thursday.",
    quote: "Do you have an extra pen?",
    images: ["/assets/cast/vidya.jpg"],
  },
];

function CharacterCard({ card }: { card: CharacterCardData }) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { reducedMotion, setCursorMode } = useSite();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 10 });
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
        className="relative h-[430px] w-[285px] sm:w-[305px] rounded-2xl text-left transition-transform duration-500 ease-out"
      >
        {/* Front Face */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[#1A130E] p-4 shadow-xl"
        >
          {/* Portrait Frame */}
          <div className="relative h-[255px] w-full overflow-hidden rounded-xl bg-[#F5EBDD]">
            {card.images.length === 1 ? (
              <Image
                src={card.images[0]}
                alt={`${card.name} character illustration`}
                fill
                sizes="300px"
                className="object-cover object-top"
              />
            ) : (
              <div className="grid h-full w-full grid-cols-2 gap-0.5 bg-[#120D09]">
                <div className="relative h-full w-full overflow-hidden bg-[#F5EBDD]">
                  <Image
                    src={card.images[0]}
                    alt="Noah character illustration"
                    fill
                    sizes="150px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="relative h-full w-full overflow-hidden bg-[#F5EBDD]">
                  <Image
                    src={card.images[1]}
                    alt="Jimmy character illustration"
                    fill
                    sizes="150px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            )}

            <span className="absolute top-2.5 left-2.5 rounded-full bg-[#120D09]/80 px-2.5 py-1 font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-[#F2B134] backdrop-blur-xs">
              {card.role}
            </span>
            <span className="absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#120D09]/70 text-[#F5EBDD]">
              <RotateCw className="h-3 w-3" />
            </span>
          </div>

          <div className="px-1 pt-3 pb-1">
            <h3 className="font-display text-2xl font-semibold text-[#F0D2A0]">
              {card.name}
            </h3>
            <p className="mt-1.5 font-serif text-[15px] leading-snug text-[#F5EBDD]/85">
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
