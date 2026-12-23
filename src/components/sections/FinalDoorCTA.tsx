"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BookmarkPlus, BookOpen, Mail } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSite } from "@/components/providers/SiteContext";
import { BOOK_FACTS, GOODREADS_URL } from "@/lib/bookData";

gsap.registerPlugin(ScrollTrigger);

export function FinalDoorCTA() {
  const doorStageRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, openBuySheet, trackStoreClick } = useSite();

  useEffect(() => {
    if (reducedMotion || !doorStageRef.current || !bgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1 },
        {
          scale: 1.3,
          ease: "none",
          scrollTrigger: {
            trigger: doorStageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );

      if (glowRef.current) {
        gsap.fromTo(
          glowRef.current,
          { opacity: 0.18, scale: 0.85 },
          {
            opacity: 0.85,
            scale: 1.8,
            ease: "none",
            scrollTrigger: {
              trigger: doorStageRef.current,
              start: "top 75%",
              end: "center center",
              scrub: 0.7,
            },
          }
        );
      }
    }, doorStageRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer
      id="step-through"
      aria-label="Step Through the Door and Book Details"
      className="relative bg-[#120D09] text-[#F5EBDD]"
    >
      {/* Scroll-scrubbed Closing Door Scene */}
      <div
        ref={doorStageRef}
        className="relative flex min-h-[76svh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
      >
        <div ref={bgRef} className="pointer-events-none absolute inset-0 z-0">
          <Image
            src="/assets/hero-door-sunset.jpg"
            alt="The open wooden door bathed in sunset light"
            fill
            sizes="100vw"
            className="object-cover object-center brightness-[0.55]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#120D09] via-transparent to-[#120D09]" />
        </div>

        {/* Flooding Light */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#F5EBDD]/80 via-[#F2B134]/40 to-transparent blur-3xl"
        />

        <div className="relative z-20 mx-auto max-w-2xl">
          <span className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#F2B134]">
            Stepping Into Something New
          </span>
          <h2 className="mt-4 font-display text-5xl font-semibold tracking-wide text-[#F0D2A0] sm:text-6xl">
            Step Through the Door
          </h2>
          <p className="mt-5 font-serif text-xl italic text-[#F5EBDD]/90">
            “For anyone who is still figuring it out, or has forgotten that
            nobody ever did.”
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              onClick={() => openBuySheet("footer_cta")}
              variant="primary"
            >
              Order now
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <a
              href={GOODREADS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackStoreClick("goodreads")}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.4)] px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#F5EBDD] transition-colors hover:border-[#F2B134] hover:text-[#F2B134]"
            >
              <BookmarkPlus className="h-4 w-4 text-[#F2B134]" />
              Add to shelf
            </a>
          </div>
        </div>
      </div>

      {/* Book Metadata & Contact */}
      <div className="border-t border-[rgba(240,210,160,0.2)] bg-[#1A130E] px-6 py-14">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          {/* Exact Book Details */}
          <div>
            <h3 className="font-display text-2xl text-[#F0D2A0]">
              Book Details
            </h3>
            <dl className="mt-5 grid grid-cols-2 gap-y-4 gap-x-6 font-sans text-xs sm:grid-cols-3">
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  Title
                </dt>
                <dd className="mt-1 text-sm text-[#F5EBDD]">
                  {BOOK_FACTS.title}
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  Author
                </dt>
                <dd className="mt-1 text-sm text-[#F5EBDD]">
                  {BOOK_FACTS.author}
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  Genre
                </dt>
                <dd className="mt-1 text-sm text-[#F5EBDD]">
                  {BOOK_FACTS.genre}
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  ISBN-13
                </dt>
                <dd className="mt-1 text-sm text-[#F5EBDD]">
                  {BOOK_FACTS.isbn13}
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  ISBN-10
                </dt>
                <dd className="mt-1 text-sm text-[#F5EBDD]">
                  {BOOK_FACTS.isbn10}
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  Edition
                </dt>
                <dd className="mt-1 text-sm text-[#F5EBDD]">
                  {BOOK_FACTS.format} · {BOOK_FACTS.pages} Pages ·{" "}
                  {BOOK_FACTS.mrp}
                </dd>
              </div>
            </dl>
          </div>

          {/* Direct Contact & Store Sheet Trigger */}
          <div>
            <h3 className="font-display text-2xl text-[#F0D2A0]">
              Get the Book &amp; Connect
            </h3>
            <p className="mt-2 font-serif text-base text-[#F5EBDD]/80">
              Available in {BOOK_FACTS.language} paperback ({BOOK_FACTS.pages}{" "}
              pages, MRP {BOOK_FACTS.mrp}) across Amazon, Flipkart, and Namya
              Setu.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openBuySheet("footer_details")}
                className="inline-flex items-center gap-2 rounded-full bg-[#F5EBDD] px-6 py-2.5 font-serif text-sm font-medium text-[#0B1026] transition-colors hover:bg-[#F2B134]"
              >
                Order now
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <a
                href={`mailto:${BOOK_FACTS.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.3)] px-5 py-2.5 font-sans text-xs tracking-wider text-[#F5EBDD] transition-colors hover:border-[#F2B134] hover:text-[#F2B134]"
              >
                <Mail className="h-3.5 w-3.5 text-[#F2B134]" />
                {BOOK_FACTS.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Slim Reference Footer Bar */}
      <div className="border-t border-[rgba(240,210,160,0.25)] bg-[#120D09] px-6 py-5 pb-20 md:pb-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5 text-[#F0D2A0]">
            <BookOpen className="h-4 w-4 text-[#F2B134]" />
            <span className="font-serif text-sm tracking-wide">
              The Summer of Seventeen
            </span>
          </div>

          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#F0D2A0]/75">
            A Novel by Vedant Baviskar
          </p>

          <div className="flex items-center gap-4 text-[#F5EBDD]/80">
            <a
              href={BOOK_FACTS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${BOOK_FACTS.instagramHandle}`}
              className="font-serif text-sm transition-colors hover:text-[#F2B134]"
            >
              Instagram
            </a>
            <a
              href={BOOK_FACTS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="font-serif text-sm transition-colors hover:text-[#F2B134]"
            >
              LinkedIn
            </a>
            <a
              href={GOODREADS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackStoreClick("goodreads")}
              className="font-serif text-sm transition-colors hover:text-[#F2B134]"
            >
              Goodreads
            </a>
            <a
              href={`mailto:${BOOK_FACTS.email}`}
              aria-label={`Email ${BOOK_FACTS.email}`}
              className="transition-colors hover:text-[#F2B134]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
