import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function setActiveLenis(instance: Lenis | null): void {
  activeLenis = instance;
}

export function getActiveLenis(): Lenis | null {
  return activeLenis;
}

/** Scrolls smoothly via Lenis when active, otherwise uses native fallback. */
export function scrollToSection(target: string | HTMLElement, offset = -72): void {
  const paused =
    typeof document !== "undefined" &&
    Boolean(document.querySelector(".app.motion-paused"));
  if (activeLenis && !paused) {
    activeLenis.scrollTo(target, {
      offset,
      duration: 1.05,
    });
    return;
  }

  const element =
    typeof target === "string"
      ? document.getElementById(target.replace(/^#/, ""))
      : target;
  element?.scrollIntoView({ behavior: paused ? "instant" : "smooth" });
}
