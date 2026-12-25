"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookmarkPlus, Globe, Mail } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";
import { BOOK_FACTS, GOODREADS_URL } from "@/lib/bookData";

gsap.registerPlugin(ScrollTrigger);

export function AboutAuthor() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const { reducedMotion, trackStoreClick } = useSite();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: 18 },
          {
            y: -18,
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
      className="relative overflow-hidden py-24 px-6"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Author Illustrated Portrait */}
        <div className="lg:col-span-5">
          <div
            ref={portraitRef}
            className="relative mx-auto aspect-[3/4] max-w-sm overflow-hidden rounded-2xl border border-[rgba(240,210,160,0.3)] bg-[#1A130E] shadow-2xl"
          >
            <Image
              src="/assets/author-silhouette.jpg"
              alt="Vedant Baviskar — Indian author of The Summer of Seventeen, a coming-of-age young adult novel"
              fill
              sizes="(max-width: 1024px) 360px, 384px"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Exact bio from "About the Author" (PDF page 108) */}
        <div className="lg:col-span-7">
          <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#F2B134]">
            About the Author
          </span>

          <h2 className="relative mt-3 inline-block font-display text-4xl font-semibold tracking-wide text-[#F0D2A0] sm:text-5xl">
            {BOOK_FACTS.author}
            <span
              ref={underlineRef}
              aria-hidden="true"
              className="mt-2 block h-[2px] w-full origin-left bg-gradient-to-r from-[#E4673B] via-[#F2B134] to-transparent"
            />
          </h2>

          <div className="mt-6 space-y-4 font-serif text-lg leading-relaxed text-[#F5EBDD]/90 sm:text-xl">
            <p>
              Vedant Baviskar is the author of <em>The Summer of Seventeen</em>,
              his debut novel.
            </p>
            <p>
              He has been writing since he was five, long before he knew it was
              something people did on purpose. He started because he wanted to
              express himself and didn’t have anyone to tell, so he gave his
              feelings to pen and paper instead. This book began when he was
              fourteen, and it took until the summer in its title to finish it.
            </p>
            <p>
              Vedant is the founder and CEO of Vesa Studios, a digital brand
              agency in Pune, and a member of Google Developer Groups (GDG) on
              Campus. He studies at the School of Mechatronics, Symbiosis Skills
              and Professional University.
            </p>
            <p>
              He believes most problems look smaller after a good conversation,
              a long walk or a decent pizza.
            </p>
            <p className="italic text-[#F0D2A0]">
              Veer, the narrator of this book, is fictional. The two are very
              much different people, and Vedant would like that on record. (Veer
              overthinks. Vedant is merely thoughtful.)
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={BOOK_FACTS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.28)] px-4 py-2 font-sans text-[11px] tracking-[0.12em] text-[#F5EBDD] transition-colors hover:border-[#F2B134] hover:text-[#F2B134]"
            >
              <Globe className="h-3.5 w-3.5 text-[#F2B134]" />
              {BOOK_FACTS.websiteLabel}
            </a>

            <a
              href={BOOK_FACTS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.28)] px-4 py-2 font-sans text-[11px] tracking-[0.12em] text-[#F5EBDD] transition-colors hover:border-[#F2B134] hover:text-[#F2B134]"
            >
              Instagram · {BOOK_FACTS.instagramHandle}
            </a>

            <a
              href={BOOK_FACTS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.28)] px-4 py-2 font-sans text-[11px] tracking-[0.12em] text-[#F5EBDD] transition-colors hover:border-[#F2B134] hover:text-[#F2B134]"
            >
              LinkedIn
            </a>

            <a
              href={`mailto:${BOOK_FACTS.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.28)] px-4 py-2 font-sans text-[11px] tracking-[0.12em] text-[#F5EBDD] transition-colors hover:border-[#F2B134] hover:text-[#F2B134]"
            >
              <Mail className="h-3.5 w-3.5 text-[#F2B134]" />
              {BOOK_FACTS.email}
            </a>

            <a
              href={GOODREADS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackStoreClick("goodreads")}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.28)] px-4 py-2 font-sans text-[11px] tracking-[0.12em] text-[#F5EBDD] transition-colors hover:border-[#F2B134] hover:text-[#F2B134]"
            >
              <BookmarkPlus className="h-3.5 w-3.5 text-[#F2B134]" />
              Goodreads
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
