"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Dual-layer liquid cursor reveal with spring physics and SVG gooey filter.
 * Automatically disables on coarse touch pointers and reduced-motion devices.
 */
export function LiquidCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const x = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.6 });
  const trailX = useSpring(rawX, { stiffness: 160, damping: 24, mass: 0.9 });
  const trailY = useSpring(rawY, { stiffness: 160, damping: 24, mass: 0.9 });

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduced) return;

    let rafId = 0;
    let active = false;

    const onMove = (e: PointerEvent) => {
      if (!active) {
        active = true;
        setEnabled(true);
      }
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rawX.set(e.clientX);
        rawY.set(e.clientY);
        const target = e.target as HTMLElement | null;
        const interactive = Boolean(
          target?.closest("a, button, [role='button'], [data-cursor]")
        );
        setHoveringInteractive(interactive);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[65] hidden md:block"
    >
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
          </filter>
        </defs>
      </svg>

      <div style={{ filter: "url(#liquid-goo)" }} className="absolute inset-0">
        <motion.div
          style={{ x: trailX, y: trailY }}
          animate={{
            scale: hoveringInteractive ? 1.85 : 1,
            opacity: hoveringInteractive ? 0.32 : 0.18,
          }}
          transition={{ duration: 0.2 }}
          className="-ml-6 -mt-6 h-12 w-12 rounded-full bg-primary"
        />
        <motion.div
          style={{ x, y }}
          animate={{ scale: hoveringInteractive ? 0.65 : 1 }}
          transition={{ duration: 0.18 }}
          className="-ml-2 -mt-2 h-4 w-4 rounded-full bg-primary mix-blend-difference"
        />
      </div>
    </div>
  );
}

/**
 * Dual-layer reveal zone that uncovers an underlying #f9966c coral-accent &
 * architectural wireframe grid layer inside a dynamic clip-path circle.
 */
export function LiquidRevealZone({
  children,
  revealLayer,
  className = "",
}: {
  children: React.ReactNode;
  revealLayer: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none transition-opacity duration-200"
        style={{
          opacity: pos.active ? 1 : 0,
          clipPath: `circle(${pos.active ? 96 : 0}px at ${pos.x}px ${pos.y}px)`,
          backgroundImage:
            "linear-gradient(to right, rgba(249,150,108,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(249,150,108,0.16) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        {revealLayer}
      </div>
    </div>
  );
}
