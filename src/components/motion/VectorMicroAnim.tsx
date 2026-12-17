"use client";

import { motion } from "framer-motion";

/**
 * Animated pulse indicator for live IST availability status.
 */
export function LivePulseIndicator() {
  return (
    <span className="relative inline-flex h-2.5 w-2.5 items-center justify-center">
      <motion.span
        animate={{ scale: [1, 2.2, 1], opacity: [0.7, 0, 0.7] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
        className="absolute inline-flex h-full w-full rounded-full bg-emerald-400"
      />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
    </span>
  );
}

/**
 * Animated scroll-down vector cue.
 */
export function ScrollCueVector() {
  return (
    <svg
      width="20"
      height="28"
      viewBox="0 0 20 28"
      fill="none"
      aria-hidden="true"
      className="text-white/75"
    >
      <rect
        x="1"
        y="1"
        width="18"
        height="26"
        rx="9"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <motion.circle
        cx="10"
        cy="8"
        r="2"
        fill="#f9966c"
        animate={{ cy: [8, 17, 8], opacity: [1, 0.35, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}
