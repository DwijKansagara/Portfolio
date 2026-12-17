"use client";

import { motion } from "framer-motion";

/**
 * macOS-style elastic genie morph wrapper for floating windows and drawers.
 */
export function GenieEffect({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scaleX: 0.42,
        scaleY: 0.18,
        skewX: -6,
        y: 60,
      }}
      animate={{
        opacity: 1,
        scaleX: 1,
        scaleY: 1,
        skewX: 0,
        y: 0,
      }}
      exit={{
        opacity: 0,
        scaleX: 0.38,
        scaleY: 0.14,
        skewX: 6,
        y: 50,
      }}
      transition={{
        type: "spring",
        stiffness: 280,
        damping: 26,
        mass: 0.85,
      }}
      style={{ transformOrigin: "bottom center" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
