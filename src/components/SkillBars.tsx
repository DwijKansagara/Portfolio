"use client";

import { motion, useReducedMotion } from "framer-motion";
import { STRONGEST_AREAS } from "@/data/skills";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function SkillBars() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-6">
      {STRONGEST_AREAS.map((area, idx) => (
        <div
          key={area.label}
          className="rounded-3xl border border-border bg-card p-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-semibold">{area.label}</h3>
            <span className="font-mono text-sm font-medium text-primary">
              {area.percentage}%
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{area.detail}</p>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-muted">
            <motion.div
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.75,
                delay: 0.08 * idx,
                ease: EDITORIAL_EASE,
              }}
              style={{
                width: `${area.percentage}%`,
                transformOrigin: "left",
              }}
              className="h-full rounded-full bg-primary"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
