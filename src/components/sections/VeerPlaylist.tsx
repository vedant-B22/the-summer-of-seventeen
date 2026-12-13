"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Disc3, Pause, Play } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

const EQ_HEIGHTS = [35, 72, 50, 90, 60, 82, 42, 68, 55, 85, 45, 70];

export function VeerPlaylist() {
  const [playing, setPlaying] = useState(true);
  const { reducedMotion } = useSite();

  return (
    <section
      id="playlist"
      aria-label="Veer's Playlist"
      className="relative overflow-hidden py-28 px-6"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Spinning Vinyl */}
        <div className="relative flex flex-col items-center justify-center">
          <div
            className={`relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center rounded-full bg-[#120C07] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${
              playing && !reducedMotion ? "animate-vinyl" : ""
            }`}
          >
            {/* Vinyl grooves */}
            <div className="absolute inset-3 rounded-full border border-[#FFF4D9]/10" />
            <div className="absolute inset-8 rounded-full border border-[#FFF4D9]/10" />
            <div className="absolute inset-14 rounded-full border border-[#FFF4D9]/10" />
            <div className="absolute inset-20 rounded-full border border-[#FFF4D9]/10" />

            {/* Center Cover Art Label */}
            <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-[#E8A33D]">
              <Image
                src="/cover-front.jpg"
                alt="Vinyl center label"
                fill
                sizes="96px"
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="h-3.5 w-3.5 rounded-full bg-[#120C07] ring-2 ring-[#FFF4D9]/60" />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[var(--text-primary)] transition-colors hover:border-[#E8A33D]"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#E8A33D]" />
                Pause Vinyl
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#E8A33D]" />
                Spin Vinyl
              </>
            )}
          </button>
        </div>

        {/* Equalizer + Spotify Embed Placeholder */}
        <div>
          <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#E8A33D]">
            Soundtrack to the Novel
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[var(--text-primary)] sm:text-5xl">
            Veer&apos;s Playlist
          </h2>
          <p className="mt-4 font-serif text-lg leading-relaxed text-[var(--text-secondary)]">
            Late-night drives, pine-camp acoustics, and rain on the windowpane.
          </p>

          {/* Animated Equalizer Bars */}
          <div
            aria-hidden="true"
            className="mt-7 flex h-12 items-end gap-1.5"
          >
            {EQ_HEIGHTS.map((h, i) => (
              <span
                key={i}
                style={{
                  height: playing && !reducedMotion ? `${h}%` : "22%",
                  animation:
                    playing && !reducedMotion
                      ? `pulse ${0.7 + (i % 4) * 0.22}s ease-in-out infinite alternate`
                      : "none",
                }}
                className="w-2 rounded-t-full bg-gradient-to-t from-[#A65A0A] to-[#E8A33D] transition-all duration-300"
              />
            ))}
          </div>

          {/* Spotify Embed Placeholder */}
          <div className="mt-8 rounded-2xl border border-dashed border-[#E8A33D]/45 bg-[var(--glass-bg)] p-6 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <Disc3 className="h-5 w-5 text-[#E8A33D]" />
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]">
                TODO: Spotify Playlist Embed
              </p>
            </div>
            <p className="mt-2 font-serif text-sm text-[var(--text-secondary)]">
              Replace this placeholder card with an{" "}
              <code className="rounded bg-[#1A1008]/10 px-1.5 py-0.5 text-xs">
                &lt;iframe src=&quot;https://open.spotify.com/embed/playlist/...&quot; /&gt;
              </code>{" "}
              once your Spotify playlist URL is ready.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
