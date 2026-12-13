"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Mail,
  Send,
} from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSite } from "@/components/providers/SiteContext";

gsap.registerPlugin(ScrollTrigger);

export function FinalDoorCTA() {
  const doorStageRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSite();

  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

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

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer
      id="step-through"
      aria-label="Step Through the Door and Book Details"
      className="relative bg-[#120D09] text-[#F3DFC0]"
    >
      {/* Scroll-scrubbed Closing Door Scene */}
      <div
        ref={doorStageRef}
        className="relative flex min-h-[78svh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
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
          className="pointer-events-none absolute top-1/2 left-1/2 z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-[#F3DFC0]/80 via-[#E8A24A]/40 to-transparent blur-3xl"
        />

        <div className="relative z-20 mx-auto max-w-2xl">
          <span className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-[#E8A24A]">
            Stepping Into Something New
          </span>
          <h2 className="mt-4 font-display text-5xl font-semibold tracking-wide text-[#F0D2A0] sm:text-6xl">
            Step Through the Door
          </h2>
          <p className="mt-5 font-serif text-xl italic text-[#F3DFC0]/90">
            “For anyone who is still figuring it out, or has forgotten that
            nobody ever did.”
          </p>

          <div className="mt-9 flex justify-center">
            <MagneticButton
              href="https://www.amazon.in/dp/B0HKG3VVRN"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              Pre-Order on Amazon
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Book Metadata & Newsletter */}
      <div className="border-t border-[rgba(240,210,160,0.2)] bg-[#1A130E] px-6 py-14">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          {/* Book Details */}
          <div>
            <h3 className="font-display text-2xl text-[#F0D2A0]">
              Book Details
            </h3>
            <dl className="mt-5 grid grid-cols-2 gap-y-4 gap-x-6 font-sans text-xs">
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  Title
                </dt>
                <dd className="mt-1 text-sm text-[#F3DFC0]">
                  The Summer of Seventeen
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  Author
                </dt>
                <dd className="mt-1 text-sm text-[#F3DFC0]">Vedant Baviskar</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  Genre
                </dt>
                <dd className="mt-1 text-sm text-[#F3DFC0]">
                  Coming-of-age novel
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  ISBN-13
                </dt>
                <dd className="mt-1 text-sm text-[#F3DFC0]">979-8144760607</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  Format
                </dt>
                <dd className="mt-1 text-sm text-[#F3DFC0]">
                  Paperback · Amazon KDP
                </dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.18em] text-[#F0D2A0]/55">
                  Edition
                </dt>
                <dd className="mt-1 text-sm text-[#F3DFC0]">
                  <a
                    href="https://www.amazon.in/dp/B0HKG3VVRN"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E8A24A] underline underline-offset-4"
                  >
                    Amazon India
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Newsletter Form UI */}
          <div>
            <h3 className="font-display text-2xl text-[#F0D2A0]">
              Notes from Vedant
            </h3>
            <p className="mt-2 font-serif text-base text-[#F3DFC0]/80">
              Occasional letters on new stories, deleted scenes, and late-night
              playlists. No spam.
            </p>

            {submitted ? (
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#E8A24A]/40 bg-[#E8A24A]/10 px-4 py-3 text-sm text-[#F3DFC0]">
                <CheckCircle2 className="h-5 w-5 text-[#E8A24A]" />
                <span>
                  You&apos;re on the list! (UI preview — connect your newsletter
                  provider when ready.)
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="mt-5 flex flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 rounded-full border border-[rgba(240,210,160,0.3)] bg-[#120D09] px-5 py-3 font-sans text-xs text-[#F3DFC0] placeholder:text-[#F3DFC0]/40 focus:border-[#E8A24A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F3DFC0] px-6 py-3 font-serif text-sm font-medium text-[#120D09] transition-colors hover:bg-[#F0D2A0]"
                >
                  Join
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Slim Reference Footer Bar */}
      <div className="border-t border-[rgba(240,210,160,0.25)] bg-[#120D09] px-6 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Left: Open-book icon + The Summer of '17 */}
          <div className="flex items-center gap-2.5 text-[#F0D2A0]">
            <BookOpen className="h-4 w-4 text-[#E8A24A]" />
            <span className="font-serif text-sm tracking-wide">
              The Summer of &apos;17
            </span>
          </div>

          {/* Center: A NOVEL BY VEDANT BAVISKAR */}
          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#F0D2A0]/75">
            A Novel by Vedant Baviskar
          </p>

          {/* Right: Follow the Journey + Instagram, YouTube, Mail */}
          <div className="flex items-center gap-4 text-[#F3DFC0]/80">
            <span className="font-serif text-sm">Follow the Journey</span>
            <a
              href="#author"
              aria-label="Instagram (TODO handle)"
              className="transition-colors hover:text-[#E8A24A]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a
              href="#author"
              aria-label="YouTube (TODO channel)"
              className="transition-colors hover:text-[#E8A24A]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4"
              >
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="#author"
              aria-label="Email (TODO address)"
              className="transition-colors hover:text-[#E8A24A]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
