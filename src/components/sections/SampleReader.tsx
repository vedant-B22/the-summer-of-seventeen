"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useSite } from "@/components/providers/SiteContext";

const PAGE_ONE_PARAGRAPHS: string[] = [
  "Then I heard it.",
  "A knock.",
  "I paused the movie.",
  "Another one. This time, louder.",
  "I looked towards the door. The sound came again, followed by a brief silence. The rain continued outside, tapping against the glass. For a moment, I wondered whether the knocking had actually happened or whether my imagination had borrowed it from the movie.",
  "Then it happened again.",
  "My heartbeat had begun to follow the rhythm. I checked the time.",
  "2:57 a.m.",
  "Wonderful.",
  "I slowly got up, trying to convince myself that it was probably nothing. Perhaps a branch had fallen against the door. Perhaps the wind had moved something outside. Perhaps—",
  "“Veer.”",
  "I froze.",
  "I knew that voice.",
  "“Veer, open the door.”",
  "Aneesa.",
  "I walked towards the entrance and looked through the peephole. She was standing outside, her hair damp, one hand holding her phone and the other wrapped around herself. Her expression was difficult to read.",
  "I opened the door.",
  "“What are you doing here?”",
  "“Hello to you too.”",
];

const PAGE_TWO_PARAGRAPHS: string[] = [
  "“It’s three in the morning.”",
  "“I know how clocks work, Veer.”",
  "I stepped aside. She walked in, leaving a few drops of rain on the floor. I closed the door and looked at her again.",
  "“Are you okay?”",
  "She didn’t answer immediately. Instead, she looked towards the television, where a frozen frame of a woman standing in a dark hallway was still staring at us.",
  "“You’re watching horror movies?”",
  "“Not anymore. Apparently, the horror has arrived in person.”",
  "She gave me a look.",
  "“Very funny.”",
  "“I try.”",
  "For a few seconds, neither of us said anything. I went to the kitchen and came back with a glass of water. She took it, holding it between both hands.",
  "“Did something happen?” I asked.",
  "“Can I just sit here for a while?”",
  "“Of course.”",
  "I didn’t ask again.",
  "We sat in the living room. The television continued playing silently, its light moving across the walls. Outside, the rain had grown heavier. Aneesa stared at the glass in her hands.",
  "“I think I’m tired,” she said.",
  "“Well, it’s three in the morning. That’s generally when people are tired.”",
  "She almost smiled.",
  "“Not that kind of tired.”",
  "I looked at her. There was something different about her that night. Aneesa was usually prepared for everything. She had an answer for almost every question, an opinion about almost every subject and an irritating ability to make people feel they hadn’t studied enough, even when they had. She was the kind of person who made a timetable and probably felt personally offended when someone didn’t follow one.",
  "But tonight she looked like someone who had misplaced the instructions to her own life.",
  "“I don’t know what I’m doing anymore,” she said.",
];

export function SampleReader() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rainAudioRef = useRef<{
    ctx: AudioContext;
    source: AudioBufferSourceNode;
    gain: GainNode;
  } | null>(null);
  const knockedForSessionRef = useRef(false);

  // step: 0 = Page 1 (mobile) / 2-page spread (desktop), 1 = Page 2 (mobile), 2 = Fade to black
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const {
    soundEnabled,
    toggleSound,
    playKnockSound,
    playPageFlipSound,
    setCursorMode,
    reducedMotion,
    openBuySheet,
  } = useSite();

  // Track desktop vs mobile breakpoint for 2-page spread vs 1-page flip
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => {
      setIsDesktop(mq.matches);
      if (mq.matches) {
        setStep((prev) => (prev === 1 ? 0 : prev));
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Track section visibility for rain canvas and audio
  useEffect(() => {
    if (!sectionRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // Visual rain on glass canvas
  useEffect(() => {
    if (reducedMotion || !isVisible || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const dropCount = window.innerWidth < 640 ? 35 : 70;
    const drops = Array.from({ length: dropCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: 12 + Math.random() * 20,
      speed: 5 + Math.random() * 5,
      alpha: 0.08 + Math.random() * 0.18,
    }));

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 1;
      for (const d of drops) {
        ctx.strokeStyle = `rgba(191, 217, 232, ${d.alpha})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 1.8, d.y + d.len);
        ctx.stroke();
        d.y += d.speed;
        d.x -= 0.6;
        if (d.y > canvas.height) {
          d.y = -d.len;
          d.x = Math.random() * canvas.width;
        }
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion, isVisible]);

  // Soft rain on glass audio + three knocks ONLY when soundEnabled is true and section is visible
  useEffect(() => {
    const stopRain = () => {
      const active = rainAudioRef.current;
      if (!active) return;
      try {
        active.gain.gain.setTargetAtTime(0.0001, active.ctx.currentTime, 0.2);
        setTimeout(() => {
          try {
            active.source.stop();
            active.ctx.close();
          } catch {
            // ignore already closed
          }
        }, 350);
      } catch {
        // ignore
      }
      rainAudioRef.current = null;
    };

    if (!soundEnabled || !isVisible) {
      stopRain();
      if (!soundEnabled) {
        knockedForSessionRef.current = false;
      }
      return;
    }

    // Start soft rain on glass
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (AudioCtx && !rainAudioRef.current) {
      try {
        const ctx = new AudioCtx();
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }
        const bufferSize = ctx.sampleRate * 3;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        // Soft pink-ish noise for rain on glass
        let b0 = 0;
        let b1 = 0;
        let b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99765 * b0 + white * 0.099046;
          b1 = 0.963 * b1 + white * 0.2965164;
          b2 = 0.57 * b2 + white * 1.0526913;
          data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.04;
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const lowpass = ctx.createBiquadFilter();
        lowpass.type = "lowpass";
        lowpass.frequency.setValueAtTime(850, ctx.currentTime);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 1.2);

        source.connect(lowpass);
        lowpass.connect(gain);
        gain.connect(ctx.destination);
        source.start();

        rainAudioRef.current = { ctx, source, gain };
      } catch {
        // Web Audio unavailable
      }
    }

    // Play the three knocks once when sound is enabled while viewing this section
    if (!knockedForSessionRef.current) {
      knockedForSessionRef.current = true;
      const timer = setTimeout(() => {
        playKnockSound();
      }, 350);
      return () => {
        clearTimeout(timer);
        stopRain();
      };
    }

    return () => {
      stopRain();
    };
  }, [soundEnabled, isVisible, playKnockSound]);

  const handleNext = () => {
    playPageFlipSound();
    if (isDesktop) {
      setStep(2);
    } else {
      setStep((prev) => (prev === 0 ? 1 : 2));
    }
  };

  const handlePrev = () => {
    playPageFlipSound();
    if (isDesktop) {
      setStep(0);
    } else {
      setStep((prev) => (prev === 2 ? 1 : 0));
    }
  };

  const handleReset = () => {
    playPageFlipSound();
    setStep(0);
  };

  const renderPageOne = (showMobileNext: boolean) => (
    <div className="relative flex flex-col justify-between p-6 sm:p-9 md:border-r md:border-[#A65A0A]/15">
      <div>
        <p className="text-center font-sans text-[10px] uppercase tracking-[0.26em] text-[#120D09]/50">
          Vedant Baviskar
        </p>
        <div className="mt-5 space-y-2.5 font-serif text-[15px] leading-[1.65] text-[#120D09]/92 sm:text-[15.5px]">
          {PAGE_ONE_PARAGRAPHS.map((p, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-4xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#A65A0A]"
                  : "indent-5"
              }
            >
              {p}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between pt-2">
        <span className="font-serif text-xs text-[#120D09]/50">40</span>
        {showMobileNext && (
          <button
            type="button"
            onClick={handleNext}
            className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A65A0A]"
          >
            Next page →
          </button>
        )}
      </div>
    </div>
  );

  const renderPageTwo = (isInteractiveSpread: boolean) => (
    <div
      onClick={isInteractiveSpread ? handleNext : undefined}
      className={`relative flex flex-col justify-between p-6 sm:p-9 ${
        isInteractiveSpread
          ? "cursor-pointer transition-colors hover:bg-[#EFE2CE]"
          : ""
      }`}
    >
      <div>
        <p className="text-center font-sans text-[10px] uppercase tracking-[0.26em] text-[#120D09]/50">
          The Summer of Seventeen
        </p>
        <div className="mt-5 space-y-2.5 font-serif text-[15px] leading-[1.65] text-[#120D09]/92 sm:text-[15.5px]">
          {PAGE_TWO_PARAGRAPHS.map((p, i) => (
            <p
              key={i}
              className={
                i === PAGE_TWO_PARAGRAPHS.length - 1
                  ? "indent-5 font-semibold text-[#120D09]"
                  : "indent-5"
              }
            >
              {p}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between pt-2">
        <span className="font-serif text-xs text-[#120D09]/50">41</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A65A0A]"
        >
          Turn the page →
        </button>
      </div>
    </div>
  );

  const pageLabel =
    step === 2
      ? "2:57 a.m."
      : isDesktop
      ? "Pages 40 – 41"
      : step === 0
      ? "Page 40"
      : "Page 41";

  return (
    <section
      id="sample"
      ref={sectionRef}
      aria-label="2:57 a.m. — Chapter IV Excerpt"
      className="relative overflow-hidden bg-[#0B1026] py-24 px-6 text-[#F5EBDD]"
    >
      {/* Rain on glass canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      />

      {/* Subtle glass condensation vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#120D09]/60 via-transparent to-[#120D09]/70"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="text-center">
          <span className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#BFD9E8]">
            Chapter IV · Excerpt
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#F0D2A0] sm:text-5xl">
            2:57 a.m.
          </h2>
          <p className="mt-3 font-serif text-base italic text-[#F5EBDD]/80">
            Rain on the glass. Turn the page when you reach the last line.
          </p>

          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-2 rounded-full border border-[#BFD9E8]/30 bg-[#0B1026]/80 px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[#BFD9E8] transition-colors hover:border-[#F2B134] hover:text-[#F5EBDD]"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#F2B134]" />
                  Sound: On (Rain &amp; Knocks)
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  Sound: Off · Turn on for rain &amp; knocks
                </>
              )}
            </button>
          </div>
        </div>

        {/* Two-Page Flip Book (One Page at a Time on Mobile) */}
        <div
          onMouseEnter={() => setCursorMode("open")}
          onMouseLeave={() => setCursorMode("default")}
          className="relative mx-auto mt-12 max-w-4xl [perspective:1800px]"
        >
          <AnimatePresence mode="wait">
            {step === 2 ? (
              /* Fade to black ending */
              <motion.div
                key="blackout"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.2 : 0.9 }}
                className="flex min-h-[520px] flex-col items-center justify-center rounded-xl border border-[rgba(240,210,160,0.22)] bg-black p-10 text-center text-[#F5EBDD] shadow-2xl"
              >
                <p className="font-display text-3xl italic text-[#F0D2A0] sm:text-5xl">
                  What happened to Aneesa?
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => openBuySheet("sample_257am")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5EBDD] px-7 py-3.5 font-serif text-base font-medium text-[#0B1026] transition-colors hover:bg-[#F2B134]"
                  >
                    Get the book
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-full border border-[rgba(240,210,160,0.3)] px-5 py-3 font-sans text-xs uppercase tracking-[0.18em] text-[#F0D2A0] transition-colors hover:border-[#F2B134]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Read again
                  </button>
                </div>
              </motion.div>
            ) : isDesktop ? (
              /* Desktop: 2-Page Spread */
              <motion.div
                key="desktop-spread"
                initial={reducedMotion ? false : { rotateY: -8, opacity: 0.6 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { rotateY: -18, opacity: 0 }
                }
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-xl border border-[#E8A24A]/30 bg-[#F5EBDD] text-[#120D09] shadow-[0_30px_70px_rgba(0,0,0,0.6)]"
              >
                {/* Center book spine shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-10 w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#120D09]/15 to-transparent"
                />
                <div className="grid min-h-[520px] grid-cols-2">
                  {renderPageOne(false)}
                  {renderPageTwo(true)}
                </div>
              </motion.div>
            ) : (
              /* Mobile: One Page at a Time Flip Book */
              <motion.div
                key={`mobile-page-${step}`}
                initial={reducedMotion ? false : { rotateY: 22, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { rotateY: -22, opacity: 0 }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative min-h-[520px] overflow-hidden rounded-xl border border-[#E8A24A]/30 bg-[#F5EBDD] text-[#120D09] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
              >
                {step === 0 ? renderPageOne(true) : renderPageTwo(false)}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Flip Book Navigation Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 0}
              aria-label="Previous page"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#BFD9E8]/25 text-[#F5EBDD] transition-colors hover:border-[#F2B134] disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-sans text-xs tracking-[0.2em] text-[#BFD9E8]/75">
              {pageLabel}
            </span>
            <button
              type="button"
              onClick={handleNext}
              disabled={step === 2}
              aria-label="Next page"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#BFD9E8]/25 text-[#F5EBDD] transition-colors hover:border-[#F2B134] disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
