"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Scroll-scrubbed 3D perspective and clip-path unmasking wrapper.
 */
export function ClipPathReveal3D({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 75%"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(10% 5% 10% 5% round 28px)", "inset(0% 0% 0% 0% round 16px)"]
  );
  const rotateX = useTransform(scrollYProgress, [0, 1], [6, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <div ref={ref} style={{ perspective: "1200px" }} className={className}>
      <motion.div style={{ clipPath, rotateX, scale }}>{children}</motion.div>
    </div>
  );
}
