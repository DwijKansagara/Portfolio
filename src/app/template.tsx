"use client";

import { motion } from "framer-motion";

/**
 * 3D Z-axis page flythrough transition across App Router navigations.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ perspective: "1200px" }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
