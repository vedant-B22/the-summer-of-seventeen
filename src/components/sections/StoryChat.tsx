"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useSite } from "@/components/providers/SiteContext";

const CHAT_MESSAGES = [
  {
    id: 1,
    sender: "other",
    text: "Are you awake?",
  },
  {
    id: 2,
    sender: "veer",
    text: "It's late. Wait — is something wrong?",
  },
  {
    id: 3,
    sender: "other",
    text: "No. I just didn't want to carry today into tomorrow alone.",
  },
  {
    id: 4,
    sender: "veer",
    text: "Then don't. I'm still here.",
  },
];

export function StoryChat() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleCountState, setVisibleCount] = useState(0);
  const { reducedMotion } = useSite();
  const visibleCount = reducedMotion ? CHAT_MESSAGES.length : visibleCountState;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          CHAT_MESSAGES.forEach((_, idx) => {
            setTimeout(() => {
              setVisibleCount((c) => Math.max(c, idx + 1));
            }, 450 * (idx + 1));
          });
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, [reducedMotion]);

  return (
    <section
      id="lamour"
      ref={sectionRef}
      aria-label="Chapter V — L'amour de ma vie"
      className="relative flex min-h-[80svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0B1026] via-[#1A130E] to-[#120D09] px-6 py-24 text-[#F5EBDD]"
    >
      <div className="mx-auto w-full max-w-md text-center">
        <span className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#E4673B]">
          V · L&apos;amour de Ma Vie
        </span>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide text-[#F0D2A0] sm:text-4xl">
          Late-Night Messages
        </h2>

        {/* Phone Chat Mockup */}
        <div className="mt-8 rounded-3xl border border-[rgba(240,210,160,0.25)] bg-[#0B1026]/90 p-5 text-left shadow-2xl">
          <div className="mb-4 flex items-center justify-between border-b border-[rgba(240,210,160,0.14)] pb-3">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#F0D2A0]/80">
              1:42 A.M.
            </span>
            <span className="h-2 w-2 rounded-full bg-[#F2B134]" />
          </div>

          <div className="flex min-h-[240px] flex-col gap-3">
            {CHAT_MESSAGES.slice(0, visibleCount).map((m) => (
              <motion.div
                key={m.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className={`max-w-[82%] rounded-2xl px-4 py-2.5 font-serif text-base ${
                  m.sender === "veer"
                    ? "self-end bg-[#E4673B]/25 text-[#F5EBDD] border border-[#E4673B]/35"
                    : "self-start bg-[#1A130E] text-[#F0D2A0] border border-[rgba(240,210,160,0.2)]"
                }`}
              >
                {m.text}
              </motion.div>
            ))}

            {/* Stops at typing dots */}
            {visibleCount >= CHAT_MESSAGES.length && (
              <div
                aria-label="Typing"
                className="flex w-16 items-center gap-1.5 self-start rounded-2xl border border-[rgba(240,210,160,0.2)] bg-[#1A130E] px-4 py-3"
              >
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#F2B134] [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#F2B134] [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#F2B134] [animation-delay:300ms]" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
