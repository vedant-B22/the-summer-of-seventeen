"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { recordStoreClick } from "@/lib/bookData";

export type SiteTheme = "golden" | "3am";
export type CursorMode = "default" | "pointer" | "drag" | "open";

interface SiteContextValue {
  theme: SiteTheme;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  setThemeDirect: (next: SiteTheme) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  playKnockSound: () => void;
  playPageFlipSound: () => void;
  cursorMode: CursorMode;
  setCursorMode: (mode: CursorMode) => void;
  reducedMotion: boolean;
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
  buySheetOpen: boolean;
  openBuySheet: (source?: string) => void;
  closeBuySheet: () => void;
  trackStoreClick: (storeId: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getReducedMotionServerSnapshot = () => false;

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<SiteTheme>("golden");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState<CursorMode>("default");
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [preloaderDoneState, setPreloaderDone] = useState(false);
  const preloaderDone = preloaderDoneState || reducedMotion;
  const [buySheetOpen, setBuySheetOpen] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const openBuySheet = useCallback((source?: string) => {
    if (source) {
      recordStoreClick(`sheet_open_${source}`);
    }
    setBuySheetOpen(true);
  }, []);

  const closeBuySheet = useCallback(() => {
    setBuySheetOpen(false);
  }, []);

  const trackStoreClick = useCallback((storeId: string) => {
    recordStoreClick(storeId);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const getAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  /** Synthesizes a warm, realistic wooden 3 a.m. door knock via Web Audio API */
  const playKnockSound = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const knockOffsets = [0, 0.16, 0.34];

    knockOffsets.forEach((offset, idx) => {
      const t = now + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(idx === 1 ? 128 : 118, t);
      osc.frequency.exponentialRampToValueAtTime(52, t + 0.085);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(480, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(idx === 2 ? 0.24 : 0.32, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.12);
    });
  }, [soundEnabled, getAudioContext]);

  /** Synthesizes a soft paper page-turn whisper */
  const playPageFlipSound = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 0.14;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1400, ctx.currentTime);
    filter.Q.setValueAtTime(0.9, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }, [soundEnabled, getAudioContext]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        getAudioContext();
      }
      return next;
    });
  }, [getAudioContext]);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: SiteTheme = theme === "golden" ? "3am" : "golden";

      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
        };
      };

      if (
        !reducedMotion &&
        typeof docWithTransition.startViewTransition === "function"
      ) {
        const x = origin?.x ?? window.innerWidth / 2;
        const y = origin?.y ?? 32;
        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        const transition = docWithTransition.startViewTransition(() => {
          setTheme(next);
          document.documentElement.setAttribute("data-theme", next);
        });

        transition.ready.then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 720,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        });
      } else {
        setTheme(next);
      }
    },
    [theme, reducedMotion]
  );

  return (
    <SiteContext.Provider
      value={{
        theme,
        toggleTheme,
        setThemeDirect: setTheme,
        soundEnabled,
        toggleSound,
        playKnockSound,
        playPageFlipSound,
        cursorMode,
        setCursorMode,
        reducedMotion,
        preloaderDone,
        setPreloaderDone,
        buySheetOpen,
        openBuySheet,
        closeBuySheet,
        trackStoreClick,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used within SiteProvider");
  }
  return ctx;
}
