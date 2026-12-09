"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Hey Clicky-style scroll-linked freehand SVG margin annotations whose pathLength
 * draws dynamically as the user scrolls past the section.
 */
export function StickyAnnotations({
  label = "built from scratch in Rajkot",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none inline-flex items-center gap-2 text-primary ${className}`}
    >
      <svg width="56" height="28" viewBox="0 0 56 28" fill="none">
        <motion.path
          d="M3 20 C 18 4, 34 24, 51 8"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <motion.path
          d="M44 7 L52 7 L50 15"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength }}
        />
      </svg>
      <span className="font-serif text-sm italic tracking-wide text-primary">
        {label}
      </span>
    </div>
  );
}
