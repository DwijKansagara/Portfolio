import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { canUsePointerEffects } from "./motionConfig";

interface LiquidCursorProps {
  children: ReactNode;
  className?: string;
  intensity?: "subtle" | "medium";
  disabled?: boolean;
}

/**
 * Effect #1: GPU-composited liquid cursor reveal overlay.
 * Tracks pointer movement via gsap.quickTo on translate3d layers (zero React
 * re-renders) and disables automatically on touch hardware or paused motion.
 */
export function LiquidCursor({
  children,
  className = "",
  intensity = "subtle",
  disabled = false,
}: LiquidCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const aura = auraRef.current;
    const lens = lensRef.current;
    if (disabled || !container || !aura || !lens || !canUsePointerEffects()) {
      return;
    }

    const xAura = gsap.quickTo(aura, "x", { duration: 0.55, ease: "power3.out" });
    const yAura = gsap.quickTo(aura, "y", { duration: 0.55, ease: "power3.out" });
    const xLens = gsap.quickTo(lens, "x", { duration: 0.24, ease: "power3.out" });
    const yLens = gsap.quickTo(lens, "y", { duration: 0.24, ease: "power3.out" });

    const onEnter = () => {
      gsap.to([aura, lens], { opacity: 1, duration: 0.3, ease: "power2.out" });
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      xAura(x);
      yAura(y);
      xLens(x);
      yLens(y);
    };

    const onLeave = () => {
      gsap.to([aura, lens], { opacity: 0, duration: 0.35, ease: "power2.out" });
    };

    container.addEventListener("pointerenter", onEnter);
    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave);

    return () => {
      container.removeEventListener("pointerenter", onEnter);
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf([aura, lens]);
    };
  }, [disabled]);

  return (
    <div ref={containerRef} className={`liquid-surface ${className}`.trim()}>
      <div
        ref={auraRef}
        className={`liquid-aura liquid-aura-${intensity}`}
        aria-hidden="true"
      />
      <div ref={lensRef} className="liquid-lens" aria-hidden="true" />
      {children}
    </div>
  );
}
