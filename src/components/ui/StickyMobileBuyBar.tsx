"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { BOOK_FACTS } from "@/lib/bookData";
import { useSite } from "@/components/providers/SiteContext";

export function StickyMobileBuyBar() {
  const { openBuySheet } = useSite();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const sampleEl = document.getElementById("sample");
      if (!sampleEl) return;
      const rect = sampleEl.getBoundingClientRect();
      // Appears after the visitor scrolls past the sample chapter
      setVisible(rect.bottom < window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[62] border-t border-[rgba(240,210,160,0.28)] bg-[#120D09]/95 px-4 py-3 backdrop-blur-lg md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-display text-base font-medium text-[#F0D2A0]">
            {BOOK_FACTS.title}
          </p>
          <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#F5EBDD]/70">
            {BOOK_FACTS.format} · {BOOK_FACTS.mrp}
          </p>
        </div>
        <button
          type="button"
          onClick={() => openBuySheet("sticky_mobile")}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F5EBDD] px-5 py-2.5 font-serif text-sm font-medium text-[#0B1026]"
        >
          Order now
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
