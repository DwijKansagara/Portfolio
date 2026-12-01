export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

export const SPRING_IMPULSE = {
  type: "spring",
  stiffness: 420,
  damping: 24,
  mass: 0.72,
} as const;

/** Checks pointer availability safely without letting OS performance flags mute desktop motion. */
export function canUsePointerEffects(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return !window.matchMedia("(pointer: coarse)").matches;
}
