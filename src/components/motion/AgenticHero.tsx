import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ParticleSculpture from "../../ParticleSculpture";
import { canUsePointerEffects } from "./motionConfig";

interface AgenticHeroProps {
  eyebrow: string;
  headlineLines: { words: string[]; mutedLine?: boolean }[];
  description: string;
  paused: boolean;
  actions: ReactNode;
  blueprintActions: ReactNode;
  footer: ReactNode;
}

/**
 * Full-bleed 100svh minimalist hero stage combining:
 * - #10 Kinetic typography slice entrance (~1.0s non-blocking)
 * - #1 Localized dual-layer Liquid Cursor Reveal mask (#FF2D55 blueprint layer)
 * - #2 Scroll-scrubbed 3D Page Flythrough exit tied to GSAP ScrollTrigger
 */
export function AgenticHero({
  eyebrow,
  headlineLines,
  description,
  paused,
  actions,
  blueprintActions,
  footer,
}: AgenticHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const blueprintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (
      paused ||
      !section ||
      !stage ||
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Clean masked typography entrance without HUD/wireframe clutter
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        "[data-agentic-dot]",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.45 },
      )
        .fromTo(
          "[data-agentic-word]",
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.78, stagger: 0.045 },
          0.08,
        )
        .fromTo(
          "[data-agentic-fade]",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 },
          0.28,
        );

      // 2. #2 Scroll-scrubbed 3D Page Flythrough exit on desktop >= 900px
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        gsap.to(stage, {
          scale: 1.09,
          rotationX: 3.5,
          yPercent: 14,
          opacity: 0.14,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.75,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, [paused]);

  // Dual-layer Liquid Cursor Reveal (#1) over the crimson blueprint overlay
  useEffect(() => {
    const section = sectionRef.current;
    const blueprint = blueprintRef.current;
    if (paused || !section || !blueprint || !canUsePointerEffects()) return;

    const initialRect = section.getBoundingClientRect();
    const mask = {
      x: initialRect.width * 0.5,
      y: initialRect.height * 0.5,
      r: 0,
    };

    const applyClip = () => {
      const value = `circle(${mask.r.toFixed(1)}px at ${mask.x.toFixed(1)}px ${mask.y.toFixed(1)}px)`;
      blueprint.style.clipPath = value;
      blueprint.style.setProperty("-webkit-clip-path", value);
    };
    applyClip();

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = section.getBoundingClientRect();
      const target = event.target as HTMLElement | null;
      const overHeadline = Boolean(target?.closest("[data-reveal-boost]"));
      gsap.to(mask, {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        r: overHeadline ? 195 : 145,
        duration: 0.26,
        ease: "power3.out",
        overwrite: "auto",
        onUpdate: applyClip,
      });
    };

    const onLeave = () => {
      gsap.to(mask, {
        r: 0,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto",
        onUpdate: applyClip,
      });
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);

    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(mask);
      blueprint.style.clipPath = "circle(0px at 50% 50%)";
      blueprint.style.setProperty("-webkit-clip-path", "circle(0px at 50% 50%)");
    };
  }, [paused]);

  return (
    <section id="home" className="hero-full" ref={sectionRef}>
      <div ref={stageRef} className="hero-flythrough-stage">
        {/* Full-bleed live canvas sculpture with soft top + left editorial vignette */}
        <div className="hero-canvas-backdrop">
          <ParticleSculpture paused={paused} />
        </div>

        {/* Minimalist Foreground Stage */}
        <div className="hero-inner">
          <div className="hero-spacer" aria-hidden="true" />

          <div className="hero-main-content">
            <p className="eyebrow mono" data-agentic-fade>
              <span className="eyebrow-dot" data-agentic-dot aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>

            <h1 className="hero-headline" data-reveal-boost>
              {headlineLines.map((line, lineIndex) => (
                <span className="headline-line" key={lineIndex}>
                  {line.words.map((word, wordIndex) => (
                    <span className="word-mask" key={`${lineIndex}-${wordIndex}`}>
                      <span
                        data-agentic-word
                        className={`word-inner${line.mutedLine ? " muted-line" : ""}`}
                      >
                        {word}
                      </span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <p className="hero-description" data-agentic-fade>
              {description}
            </p>

            <div className="hero-actions-row" data-agentic-fade>
              <div className="hero-buttons">{actions}</div>
            </div>
          </div>

          <div className="hero-footer mono" data-agentic-fade>
            {footer}
          </div>
        </div>

        {/* Dual-Layer #1 Liquid Cursor Reveal Overlay (Surgical Crimson Spotlight) */}
        <div
          ref={blueprintRef}
          className="hero-blueprint-layer"
          aria-hidden="true"
        >
          <div className="hero-blueprint-grid" />
          <div className="hero-inner hero-inner-blueprint">
            <div className="hero-spacer" aria-hidden="true" />

            <div className="hero-main-content">
              <p className="eyebrow mono">
                <span className="eyebrow-dot" aria-hidden="true" />
                <span>{eyebrow}</span>
              </p>

              <div className="hero-headline hero-headline-blueprint">
                {headlineLines.map((line, lineIndex) => (
                  <span className="headline-line" key={lineIndex}>
                    {line.words.map((word, wordIndex) => (
                      <span className="word-mask" key={`${lineIndex}-${wordIndex}`}>
                        <span className="word-inner">{word}</span>
                      </span>
                    ))}
                  </span>
                ))}
              </div>

              <p className="hero-description">{description}</p>

              <div className="hero-actions-row">
                <div className="hero-buttons">{blueprintActions}</div>
              </div>
            </div>

            <div className="hero-footer mono">{footer}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
