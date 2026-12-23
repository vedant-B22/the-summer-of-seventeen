"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Disc3, Pause, Play } from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

const EQ_HEIGHTS = [35, 72, 50, 90, 60, 82, 42, 68, 55, 85, 45, 70];

const PLAYLIST_TRACKS = [
  {
    id: "greatest",
    order: "01",
    title: "THE GREATEST",
    artist: "Billie Eilish",
    embedUrl:
      "https://open.spotify.com/embed/track/6TGd66r0nlPaYm3KIoI7ET?utm_source=generator&theme=0",
  },
  {
    id: "lamour",
    order: "02",
    title: "L’AMOUR DE MA VIE",
    artist: "Billie Eilish",
    embedUrl:
      "https://open.spotify.com/embed/track/6fPan2saHdFaIHuTSatORv?utm_source=generator&theme=0",
  },
];

export function VeerPlaylist() {
  const [playing, setPlaying] = useState(true);
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const { reducedMotion } = useSite();

  const currentTrack = PLAYLIST_TRACKS[activeTrackIdx];

  return (
    <section
      id="playlist"
      aria-label="Veer's Playlist"
      className="relative overflow-hidden py-24 px-6"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Spinning Vinyl */}
        <div className="relative flex flex-col items-center justify-center">
          <div
            className={`relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center rounded-full bg-[#120C07] shadow-[0_24px_60px_rgba(0,0,0,0.55)] ${
              playing && !reducedMotion ? "animate-vinyl" : ""
            }`}
          >
            {/* Vinyl grooves */}
            <div className="absolute inset-3 rounded-full border border-[#F5EBDD]/10" />
            <div className="absolute inset-8 rounded-full border border-[#F5EBDD]/10" />
            <div className="absolute inset-14 rounded-full border border-[#F5EBDD]/10" />
            <div className="absolute inset-20 rounded-full border border-[#F5EBDD]/10" />

            {/* Center Cover Art Label */}
            <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-[#F2B134]">
              <Image
                src="/cover-front.jpg"
                alt="The Summer of Seventeen vinyl center label"
                fill
                sizes="96px"
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="h-3.5 w-3.5 rounded-full bg-[#120C07] ring-2 ring-[#F5EBDD]/60" />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[var(--text-primary)] transition-colors hover:border-[#F2B134]"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#F2B134]" />
                Pause Vinyl
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#F2B134]" />
                Spin Vinyl
              </>
            )}
          </button>
        </div>

        {/* Track Queue + Official Spotify Embed */}
        <div>
          <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#F2B134]">
            Soundtrack to the Novel
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#F0D2A0] sm:text-5xl">
            Veer&apos;s Playlist
          </h2>
          <p className="mt-3 font-serif text-lg leading-relaxed text-[#F5EBDD]/85">
            Late-night drives, pine-camp stillness, and rain on the glass. Press
            play on Spotify below.
          </p>

          {/* Animated Equalizer Bars */}
          <div aria-hidden="true" className="mt-6 flex h-10 items-end gap-1.5">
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
                className="w-2 rounded-t-full bg-gradient-to-t from-[#E4673B] to-[#F2B134] transition-all duration-300"
              />
            ))}
          </div>

          {/* Track Queue Switcher (THE GREATEST -> L'AMOUR DE MA VIE) */}
          <div className="mt-6 flex flex-col gap-2.5">
            {PLAYLIST_TRACKS.map((track, idx) => {
              const active = idx === activeTrackIdx;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setActiveTrackIdx(idx);
                    setPlaying(true);
                  }}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                    active
                      ? "border-[#F2B134] bg-[#1D150F] text-[#F5EBDD]"
                      : "border-[rgba(240,210,160,0.22)] bg-[#140F0B]/60 text-[#F5EBDD]/70 hover:border-[rgba(240,210,160,0.45)]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-[#F2B134]">
                      {track.order}
                    </span>
                    <div>
                      <p className="font-display text-lg font-medium leading-none">
                        {track.title}
                      </p>
                      <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.18em] opacity-65">
                        {track.artist}
                      </p>
                    </div>
                  </div>
                  <Disc3
                    className={`h-4 w-4 ${
                      active ? "text-[#F2B134]" : "opacity-40"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Official Spotify Embed */}
          <div className="mt-5 overflow-hidden rounded-xl border border-[rgba(240,210,160,0.25)] bg-[#120D09]">
            <iframe
              key={currentTrack.id}
              title={`Spotify player: ${currentTrack.title} by ${currentTrack.artist}`}
              src={currentTrack.embedUrl}
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="block border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
