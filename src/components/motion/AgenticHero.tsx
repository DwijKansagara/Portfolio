"use client";

import { motion } from "framer-motion";
import { SITE_PROFILE } from "@/data/profile";

/**
 * Agentic Build hero choreography overlay: animated 1px architectural hairlines
 * and Rajkot coordinate telemetry tags that frame the hero canvas cleanly.
 */
export function AgenticHero({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-full w-full">
      {/* Animated 1px architectural perimeter hairlines */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
        className="pointer-events-none absolute inset-x-6 top-20 z-10 h-px bg-white/15 md:inset-x-12"
      />
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "top" }}
        className="pointer-events-none absolute bottom-12 left-6 top-20 z-10 hidden w-px bg-white/10 md:left-12 md:block"
      />
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "top" }}
        className="pointer-events-none absolute bottom-12 right-6 top-20 z-10 hidden w-px bg-white/10 md:right-12 md:block"
      />

      {/* Corner coordinate & telemetry tags */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-6 top-24 z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/75 md:inset-x-16"
      >
        <span>22.3039° N, 70.8022° E // RAJKOT</span>
        <span className="hidden sm:inline">{SITE_PROFILE.status}</span>
      </motion.div>

      {children}
    </div>
  );
}
