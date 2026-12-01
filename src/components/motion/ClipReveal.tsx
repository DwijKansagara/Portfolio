import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let scrollTriggerRegistered = false;

function ensureScrollTrigger(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  if (!scrollTriggerRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    scrollTriggerRegistered = true;
  }
  return true;
}

interface ClipRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "right";
  delay?: number;
}

/**
 * Effect #8: GPU-composited scroll-triggered clip-path reveal.
 */
export function ClipReveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
}: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !ensureScrollTrigger()) return;

    const fromClip =
      direction === "right" ? "inset(0% 100% 0% 0%)" : "inset(14% 0% 0% 0%)";

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: fromClip, opacity: 0.15, y: direction === "up" ? 16 : 0 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          y: 0,
          duration: 0.72,
          delay,
          ease: "power4.out",
          clearProps: "clipPath,transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [direction, delay]);

  return (
    <div ref={ref} className={`clip-reveal ${className}`.trim()}>
      {children}
    </div>
  );
}
