import { useState, type ReactNode } from "react";

type MotionPreset = "pulse" | "arrow" | "radar" | "orbit";
type TriggerMode = "mount" | "hover" | "click" | "inView";

interface MotionAssetProps {
  preset?: MotionPreset;
  /** Optional local animation path under /animations/ (never external CDN). */
  src?: string;
  trigger?: TriggerMode;
  className?: string;
  label?: string;
  fallback?: ReactNode;
}

/**
 * Code-driven inline SVG vector micro-animation helper.
 * Supports optional local assets in /animations/ with graceful SVG fallback.
 */
export function MotionAsset({
  preset = "pulse",
  src,
  trigger = "mount",
  className = "",
  label,
  fallback,
}: MotionAssetProps) {
  const [engaged, setEngaged] = useState(trigger === "mount" || trigger === "inView");
  const isLocalAsset = Boolean(src && src.startsWith("/animations/"));

  if (fallback && isLocalAsset) {
    return <span className={`motion-asset ${className}`}>{fallback}</span>;
  }

  return (
    <span
      className={`motion-asset motion-${preset} ${engaged ? "is-engaged" : ""} ${className}`.trim()}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      onMouseEnter={trigger === "hover" ? () => setEngaged(true) : undefined}
      onMouseLeave={trigger === "hover" ? () => setEngaged(false) : undefined}
      onClick={trigger === "click" ? () => setEngaged((prev) => !prev) : undefined}
    >
      {preset === "pulse" && (
        <svg viewBox="0 0 16 16" width="14" height="14">
          <circle className="ma-ring" cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle className="ma-core" cx="8" cy="8" r="2.5" fill="currentColor" />
        </svg>
      )}
      {preset === "radar" && (
        <svg viewBox="0 0 24 24" width="18" height="18">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.28" />
          <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
          <line className="ma-sweep" x1="12" y1="12" x2="12" y2="3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}
      {preset === "orbit" && (
        <svg viewBox="0 0 24 24" width="18" height="18">
          <ellipse cx="12" cy="12" rx="9.5" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(-24 12 12)" opacity="0.45" />
          <circle cx="12" cy="12" r="2.4" fill="currentColor" />
          <circle className="ma-satellite" cx="20" cy="9" r="1.8" fill="currentColor" />
        </svg>
      )}
      {preset === "arrow" && (
        <svg viewBox="0 0 16 16" width="14" height="14">
          <path d="M3 13L13 3M13 3H6.5M13 3V9.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}
