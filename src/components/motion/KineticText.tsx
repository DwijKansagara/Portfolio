"use client";

import { motion } from "framer-motion";

/**
 * Masked line-by-line kinetic typography reveal mixing Bricolage Grotesque
 * and italic Instrument Serif emphasis words.
 */
export function KineticText({
  text,
  accentWord,
  immediate = false,
  className = "",
}: {
  text: string;
  accentWord?: string;
  immediate?: boolean;
  className?: string;
}) {
  const words = text.split(" ");

  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, idx) => {
        const isAccent =
          accentWord &&
          word.toLowerCase().replace(/[^a-z]/g, "") ===
            accentWord.toLowerCase().replace(/[^a-z]/g, "");
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em]"
          >
            <motion.span
              initial={{ y: "105%", opacity: 0 }}
              animate={immediate ? { y: "0%", opacity: 1 } : undefined}
              whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
              viewport={immediate ? undefined : { once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block ${
                isAccent ? "font-serif italic font-normal text-primary" : ""
              }`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
