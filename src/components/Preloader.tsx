"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SITE_PROFILE } from "@/data/profile";

type PreloaderPhase = "counting" | "exiting" | "done";

/**
 * Full-screen kartikeyaa.me-style 000-100 monospace preloader.
 * Mounts in the "counting" phase on every initial page load / refresh
 * (no sessionStorage block), exits with a smooth curtain slide-up, and
 * supports on-demand replay via the "replay-preloader" window event.
 */
export function Preloader() {
  const [phase, setPhase] = useState<PreloaderPhase>("counting");
  const [count, setCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const rafRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const unmountRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    if (timerRef.current) clearTimeout(timerRef.current);
    if (unmountRef.current) clearTimeout(unmountRef.current);
  }, []);

  const triggerExit = useCallback(() => {
    setPhase("exiting");
    if (unmountRef.current) clearTimeout(unmountRef.current);
    unmountRef.current = setTimeout(() => {
      setPhase("done");
    }, 800);
  }, []);

  const startCountdown = useCallback(() => {
    clearTimers();
    setPhase("counting");
    setCount(0);

    const start = performance.now();
    const duration = 1400;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        timerRef.current = setTimeout(triggerExit, 150);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [clearTimers, triggerExit]);

  useEffect(() => {
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const initTimer = setTimeout(() => {
      if (isReduced) setReducedMotion(true);
      startCountdown();
    }, 0);

    const onReplay = () => startCountdown();
    window.addEventListener("replay-preloader", onReplay);

    return () => {
      clearTimeout(initTimer);
      clearTimers();
      window.removeEventListener("replay-preloader", onReplay);
    };
  }, [clearTimers, startCountdown]);

  const handleSkip = () => {
    clearTimers();
    setCount(100);
    triggerExit();
  };

  const stageText =
    count < 38
      ? "[01] COMPILING GLSL SHADERS"
      : count < 82
        ? "[02] HYDRATING WORKSPACE"
        : "[03] READY";

  if (phase === "done") return null;

  return (
    <motion.div
      key="preloader-curtain"
      initial={false}
      animate={
        phase === "exiting"
          ? reducedMotion
            ? { opacity: 0 }
            : { y: "-100%" }
          : { y: "0%", opacity: 1 }
      }
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (phase === "exiting") setPhase("done");
      }}
      onClick={handleSkip}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[9999] flex flex-col justify-between overflow-hidden border-b border-white/15 bg-[#0f100e] p-6 text-[#f3f3ec] sm:p-10"
    >
      {/* Subtle .05 film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(243,243,236,0.35) 0.5px, transparent 0.5px)",
          backgroundSize: "4px 4px",
        }}
      />

      {/* Top Telemetry Hairline */}
      <div className="relative flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#a8ada4]">
        <span>DWIJ KANSAGARA // PORTFOLIO 2026</span>
        <span>Click anywhere to skip</span>
      </div>

      {/* Center Monogram & Peach-Coral Progress Line */}
      <div className="relative flex flex-col items-start gap-4">
        <div className="flex w-full items-baseline justify-between gap-4">
          <div className="font-display text-4xl font-bold tracking-tight text-[#f3f3ec] sm:text-5xl">
            DK<span className="font-serif italic font-normal text-[#f9966c]">.</span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f9966c]">
            {stageText}
          </span>
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-[#f9966c] transition-transform duration-75 ease-out"
            style={{
              transform: `scaleX(${count / 100})`,
              transformOrigin: "left",
            }}
          />
        </div>
      </div>

      {/* Bottom Tabular Counter */}
      <div className="relative flex items-end justify-between border-t border-white/10 pt-4">
        <div>
          <p className="font-display text-lg font-medium tracking-tight text-[#f3f3ec] sm:text-2xl">
            {SITE_PROFILE.role}
          </p>
          <p className="mt-1 font-serif text-xl italic text-[#a8ada4]">
            {SITE_PROFILE.location}
          </p>
        </div>
        <div className="font-mono text-6xl font-medium tabular-nums leading-none tracking-tighter text-[#f3f3ec] sm:text-8xl">
          {String(count).padStart(3, "0")}
        </div>
      </div>
    </motion.div>
  );
}
