"use client";

import React, { useState } from "react";
import { motion, PanInfo } from "framer-motion";
import { Check, Copy, Shuffle } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

interface RuleNote {
  num: string;
  rule: string;
  subtext: string;
  rotate: number;
}

const RULES: RuleNote[] = [
  {
    num: "Rule #01",
    rule: "Everybody else looks like they read the manual. They didn't. They're just better at squinting.",
    subtext: "Filed under: High school hallways & midnight ceiling-staring.",
    rotate: -3,
  },
  {
    num: "Rule #02",
    rule: "If your dog sits next to you without asking what's wrong, you are legally required to share half your biscuit.",
    subtext: "Filed under: Unconditional alliances.",
    rotate: 2.5,
  },
  {
    num: "Rule #03",
    rule: "Three friends will always agree on where to eat only after 45 minutes of saying 'I'm fine with anything.'",
    subtext: "Filed under: Camp logistics.",
    rotate: -1.8,
  },
  {
    num: "Rule #04",
    rule: "Never trust a quiet phone at 11:58 p.m. If it's going to ring, it waits until you're almost asleep.",
    subtext: "Filed under: Fathers & time zones.",
    rotate: 3.2,
  },
  {
    num: "Rule #05",
    rule: "Nothing good or sensible happens after 2:30 a.m. — except the conversations you remember ten years later.",
    subtext: "Filed under: Rain on the porch.",
    rotate: -2.4,
  },
  {
    num: "Rule #06",
    rule: "Being sixteen is mostly pretending you meant to trip on that step.",
    subtext: "Filed under: Dignity management.",
    rotate: 1.6,
  },
  {
    num: "Rule #07",
    rule: "When someone becomes your entire world, remember to check if they still know where the door is.",
    subtext: "Filed under: First love footnotes.",
    rotate: -3.5,
  },
  {
    num: "Rule #08",
    rule: "Silence isn't awkward once you stop trying to fill it with things you don't mean.",
    subtext: "Filed under: The Summer of Seventeen.",
    rotate: 2.0,
  },
];

export function HandbookStack() {
  const [cards, setCards] = useState<RuleNote[]>(RULES);
  const [copied, setCopied] = useState(false);
  const { setCursorMode, reducedMotion } = useSite();

  const sendTopToBack = () => {
    setCards((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const shuffleCards = () => {
    setCards((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (Math.abs(info.offset.x) > 85 || Math.abs(info.velocity.x) > 320) {
      sendTopToBack();
    }
  };

  const topCard = cards[0];

  const handleShare = async () => {
    const shareText = `${topCard.num}: "${topCard.rule}" — from The Summer of Seventeen by Vedant Baviskar`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="handbook"
      aria-label="The Handbook Nobody Got"
      className="relative overflow-hidden py-28 px-6"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        {/* Left copy */}
        <div>
          <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#E8A33D]">
            Field Notes on Growing Up
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[var(--text-primary)] sm:text-5xl">
            The Handbook Nobody Got
          </h2>
          <p className="mt-5 max-w-md font-serif text-lg leading-relaxed text-[var(--text-secondary)]">
            Veer spent sixteen years wondering why everyone else seemed to have
            received a manual. Drag, throw, or shuffle through the unofficial
            notes.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-full bg-[#A65A0A] px-5 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#FFF4D9] transition-colors hover:bg-[#b8650c]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied rule!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Share this rule
                </>
              )}
            </button>

            <button
              type="button"
              onClick={shuffleCards}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:border-[#E8A33D]"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#E8A33D]" />
              Shuffle deck
            </button>
          </div>
        </div>

        {/* Right interactive stack */}
        <div
          onMouseEnter={() => setCursorMode("drag")}
          onMouseLeave={() => setCursorMode("default")}
          className="relative mx-auto flex h-[370px] w-full max-w-[410px] items-center justify-center"
        >
          {cards
            .slice(0, 4)
            .reverse()
            .map((card, revIdx, arr) => {
              const isTop = revIdx === arr.length - 1;
              const depth = arr.length - 1 - revIdx;
              return (
                <motion.div
                  key={card.num}
                  style={{
                    zIndex: revIdx + 1,
                    rotate: isTop ? 0 : card.rotate,
                  }}
                  animate={{
                    scale: 1 - depth * 0.04,
                    y: depth * 10,
                    opacity: 1 - depth * 0.14,
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  drag={isTop && !reducedMotion ? true : false}
                  dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                  dragElastic={0.85}
                  onDragEnd={isTop ? handleDragEnd : undefined}
                  whileDrag={{ scale: 1.03, rotate: 4 }}
                  className={`absolute flex h-[310px] w-full flex-col justify-between rounded-xl border border-[#A65A0A]/25 bg-[#FFF4D9] p-7 text-[#1A1008] shadow-2xl select-none ${
                    isTop ? "cursor-grab active:cursor-grabbing" : ""
                  }`}
                >
                  {/* Paper ruled lines accent */}
                  <div className="flex items-center justify-between border-b border-[#A65A0A]/20 pb-3">
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A65A0A]">
                      {card.num}
                    </span>
                    <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#1A1008]/45">
                      Drag to toss →
                    </span>
                  </div>

                  <p className="font-serif text-xl leading-snug text-[#1A1008] sm:text-2xl">
                    “{card.rule}”
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-serif text-xs italic text-[#1A1008]/60">
                      {card.subtext}
                    </span>
                    {isTop && (
                      <button
                        type="button"
                        onClick={sendTopToBack}
                        className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#A65A0A] underline underline-offset-4"
                      >
                        Next
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
