"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSite } from "@/components/providers/SiteContext";
import { BOOK_FACTS } from "@/lib/bookData";

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const Book3DCanvas = dynamic(
  () => import("@/components/three/Book3DCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative h-[300px] w-[194px] overflow-hidden rounded-r-md shadow-2xl">
          <Image
            src="/cover-front.jpg"
            alt="The Summer of Seventeen Paperback Front Cover"
            fill
            sizes="200px"
            className="object-cover"
          />
        </div>
      </div>
    ),
  }
);

export function Paperback3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const { reducedMotion, openBuySheet } = useSite();
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (reducedMotion || window.innerWidth < 768) {
        setUseFallback(true);
        return;
      }
      try {
        const testCanvas = document.createElement("canvas");
        const gl =
          testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
        if (!gl) setUseFallback(true);
      } catch {
        setUseFallback(true);
      }
    });
    return () => cancelAnimationFrame(id);
  }, [reducedMotion]);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const p = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      scrollProgressRef.current = p;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  const fallbackCard = (
    <div className="group [perspective:1000px]">
      <div className="relative h-[320px] w-[206px] overflow-hidden rounded-r-md shadow-2xl transition-transform duration-500 group-hover:[transform:rotateY(-18deg)_rotateX(4deg)]">
        <Image
          src="/cover-front.jpg"
          alt="The Summer of Seventeen Paperback Front Cover"
          fill
          sizes="220px"
          className="object-cover"
        />
      </div>
    </div>
  );

  return (
    <section
      id="paperback"
      ref={sectionRef}
      aria-label="The 3D Paperback"
      className="relative overflow-hidden py-28 px-6"
    >
      {/* Large Pull Quote Above Buy Section */}
      <div className="mx-auto mb-20 max-w-4xl text-center">
        <div
          aria-hidden="true"
          className="mx-auto mb-6 h-px w-16 bg-[#E8A33D]/50"
        />
        <blockquote className="font-display text-3xl italic leading-snug tracking-wide text-[#F0D2A0] sm:text-4xl lg:text-5xl">
          “Maybe love wasn&apos;t always the person who made you feel like you
          were living in a film.”
        </blockquote>
        <div
          aria-hidden="true"
          className="mx-auto mt-6 h-px w-16 bg-[#E8A33D]/50"
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* 3D Book Stage */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            mouseRef.current = { x: 0, y: 0 };
          }}
          className="relative flex h-[430px] w-full items-center justify-center rounded-3xl border border-[var(--border-subtle)] bg-gradient-to-b from-[#E8A33D]/10 to-transparent"
        >
          {useFallback ? (
            fallbackCard
          ) : (
            <WebGLErrorBoundary fallback={fallbackCard}>
              <Book3DCanvas
                mouseRef={mouseRef}
                scrollProgressRef={scrollProgressRef}
              />
            </WebGLErrorBoundary>
          )}
        </div>

        {/* Edition Details */}
        <div>
          <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#E8A33D]">
            Hold It In Your Hands
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[var(--text-primary)] sm:text-5xl">
            The Paperback Edition
          </h2>
          <p className="mt-5 font-serif text-lg leading-relaxed text-[var(--text-secondary)]">
            Move your cursor or scroll to inspect the wraparound cover — front,
            spine, and back — printed via Amazon KDP.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-[var(--border-subtle)] py-6 font-sans text-xs sm:grid-cols-3">
            <div>
              <dt className="uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Format
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {BOOK_FACTS.format} · {BOOK_FACTS.pages} Pages
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.18em] text-[var(--text-muted)]">
                ISBN-13
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {BOOK_FACTS.isbn13}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Price
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                MRP {BOOK_FACTS.mrp}
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <MagneticButton
              onClick={() => openBuySheet("paperback")}
              variant="primary"
            >
              Order now
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
