"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Spatial 3D tilt wrapper applying ±6deg spring rotation + specular sheen on pointer hover.
 */
export function TiltCard3D({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 240, damping: 26 });
  const rotateY = useSpring(ry, { stiffness: 240, damping: 26 });
  const [sheen, setSheen] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rx.set(-py * 12);
    ry.set(px * 12);
    setSheen({
      x: (px + 0.5) * 100,
      y: (py + 0.5) * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    setSheen((s) => ({ ...s, active: false }));
  };

  return (
    <div style={{ perspective: "1000px" }} className={className}>
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="relative h-full"
      >
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300"
          style={{
            opacity: sheen.active ? 1 : 0,
            background: `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(249, 150, 108, 0.16), transparent 58%)`,
          }}
        />
      </motion.div>
    </div>
  );
}
