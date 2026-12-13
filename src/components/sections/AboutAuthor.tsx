"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AtSign, Mail, User } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

gsap.registerPlugin(ScrollTrigger);

export function AboutAuthor() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const { reducedMotion } = useSite();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: 24 },
          {
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
      if (underlineRef.current) {
        gsap.fromTo(
          underlineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: underlineRef.current,
              start: "top 85%",
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="author"
      ref={sectionRef}
      aria-label="About the Author"
      className="relative overflow-hidden py-28 px-6"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Parallax Portrait Placeholder */}
        <div className="lg:col-span-5">
          <div
            ref={portraitRef}
            className="relative mx-auto flex aspect-[4/5] max-w-sm flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#E8A33D]/45 bg-[var(--glass-bg)] p-8 text-center shadow-xl"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#E8A33D]/40 bg-[#E8A33D]/10 text-[#E8A33D]">
              <User className="h-9 w-9" />
            </div>
            <p className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-primary)]">
              TODO: Author Portrait
            </p>
            <p className="mt-2 font-serif text-sm text-[var(--text-secondary)]">
              Add a portrait of Vedant Baviskar to{" "}
              <code className="text-xs">/public/author.jpg</code> and render
              with <code className="text-xs">next/image</code>.
            </p>
          </div>
        </div>

        {/* Bio & Socials */}
        <div className="lg:col-span-7">
          <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#E8A33D]">
            About the Author
          </span>

          <h2 className="relative mt-3 inline-block font-display text-4xl font-semibold tracking-wide text-[var(--text-primary)] sm:text-5xl">
            Vedant Baviskar
            <span
              ref={underlineRef}
              aria-hidden="true"
              className="mt-2 block h-[2px] w-full origin-left bg-gradient-to-r from-[#A65A0A] via-[#E8A33D] to-transparent"
            />
          </h2>

          <p className="mt-6 font-serif text-xl leading-relaxed text-[var(--text-primary)]">
            TODO: Replace with Vedant Baviskar&apos;s short author bio — where
            you&apos;re from, what inspired <em>The Summer of Seventeen</em>,
            and what you do when you&apos;re not writing.
          </p>

          <p className="mt-4 font-serif text-base leading-relaxed text-[var(--text-secondary)]">
            TODO: Optional second paragraph about your writing process, late
            nights, or a note to readers who picked up the book.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#author"
              aria-label="Instagram (TODO handle)"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)] transition-colors hover:border-[#E8A33D] hover:text-[var(--text-primary)]"
            >
              <AtSign className="h-3.5 w-3.5 text-[#E8A33D]" />
              TODO: @instagram
            </a>
            <a
              href="#author"
              aria-label="Author Email (TODO email)"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)] transition-colors hover:border-[#E8A33D] hover:text-[var(--text-primary)]"
            >
              <Mail className="h-3.5 w-3.5 text-[#E8A33D]" />
              TODO: author@email.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
