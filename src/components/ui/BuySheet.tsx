"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookmarkPlus, ExternalLink, X } from "lucide-react";
import { BOOK_FACTS, GOODREADS_URL, STORE_LINKS } from "@/lib/bookData";
import { useSite } from "@/components/providers/SiteContext";

export function BuySheet() {
  const { buySheetOpen, closeBuySheet, trackStoreClick, reducedMotion } =
    useSite();

  useEffect(() => {
    if (!buySheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBuySheet();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [buySheetOpen, closeBuySheet]);

  return (
    <AnimatePresence>
      {buySheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="get-the-book-title"
          className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center sm:p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBuySheet}
            className="fixed inset-0 bg-[#070914]/80 backdrop-blur-sm"
          />

          {/* Sheet Panel */}
          <motion.div
            initial={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-t-3xl border border-[rgba(240,210,160,0.28)] bg-[#140F0B] p-6 sm:rounded-2xl sm:p-7 text-[#F5EBDD] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#F2B134]">
                  {BOOK_FACTS.format} · {BOOK_FACTS.pages} Pages ·{" "}
                  {BOOK_FACTS.mrp}
                </p>
                <h2
                  id="get-the-book-title"
                  className="mt-1.5 font-display text-3xl font-medium text-[#F0D2A0]"
                >
                  Get the book
                </h2>
                <p className="mt-1 font-serif text-sm text-[#F5EBDD]/75">
                  {BOOK_FACTS.title} by {BOOK_FACTS.author} · ISBN-13{" "}
                  {BOOK_FACTS.isbn13}
                </p>
              </div>
              <button
                type="button"
                onClick={closeBuySheet}
                aria-label="Close Get the book sheet"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(240,210,160,0.28)] text-[#F5EBDD] transition-colors hover:border-[#F2B134] hover:text-[#F2B134]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Three Stores */}
            <div className="mt-6 flex flex-col gap-3">
              {STORE_LINKS.map((store) => (
                <a
                  key={store.id}
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackStoreClick(store.id)}
                  className="group flex items-center justify-between rounded-xl border border-[rgba(240,210,160,0.25)] bg-[#1D150F] px-5 py-4 transition-all hover:border-[#F2B134] hover:bg-[#241A12]"
                >
                  <div>
                    <p className="font-display text-xl font-medium text-[#F5EBDD] group-hover:text-[#F2B134]">
                      {store.name}
                    </p>
                    <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#F5EBDD]/60">
                      {store.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EBDD] px-4 py-1.5 font-serif text-sm font-medium text-[#0B1026] transition-colors group-hover:bg-[#F2B134]">
                    Order now
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>

            {/* Secondary Goodreads Link */}
            <div className="mt-5 border-t border-[rgba(240,210,160,0.18)] pt-4 text-center">
              <a
                href={GOODREADS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackStoreClick("goodreads")}
                className="inline-flex items-center gap-2 font-serif text-sm text-[#F0D2A0]/85 underline underline-offset-4 transition-colors hover:text-[#F2B134]"
              >
                <BookmarkPlus className="h-4 w-4 text-[#F2B134]" />
                Add to shelf on Goodreads
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
