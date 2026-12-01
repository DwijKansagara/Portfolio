import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setActiveLenis } from "./scrollManager";

/**
 * Coordinates Lenis smooth inertia scrolling with GSAP ScrollTrigger ticks.
 * Can be disabled interactively via the hero motion pause toggle.
 */
export function SmoothScroll({ paused = false }: { paused?: boolean }) {
  useEffect(() => {
    if (
      paused ||
      typeof window === "undefined" ||
      typeof ResizeObserver !== "function" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      respectReducedMotion: false,
    });

    setActiveLenis(lenis);
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      setActiveLenis(null);
    };
  }, [paused]);

  return null;
}
