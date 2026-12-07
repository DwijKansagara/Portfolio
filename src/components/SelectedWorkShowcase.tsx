import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch as Github } from "lucide-react";
import { Branches } from "@lucasmarkes/hairline/react";
import { ProjectVisual } from "../ProjectVisual";
import {
  SOCIAL_LINKS,
  projects,
  type ProjectEntry,
} from "../portfolio";
import { ClipReveal } from "./motion/ClipReveal";
import {
  SPRING_IMPULSE,
  canUsePointerEffects,
} from "./motion/motionConfig";
import { getActiveLenis } from "./motion/scrollManager";

const FILTER_OPTIONS = [
  { id: "All work", label: "All work" },
  { id: "AI & interaction", label: "AI & interaction" },
  { id: "Creative web", label: "Creative web" },
] as const;

/**
 * Interactive visual frame with subtle clamped (+-4 deg) spatial tilt
 * for desktop fine-pointer devices.
 */
function SpatialVisualFrame({ project }: { project: ProjectEntry }) {
  const frameRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !canUsePointerEffects()) return;

    const rotX = gsap.quickTo(frame, "rotationX", {
      duration: 0.4,
      ease: "power3.out",
    });
    const rotY = gsap.quickTo(frame, "rotationY", {
      duration: 0.4,
      ease: "power3.out",
    });

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = frame.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      rotY(nx * 8);
      rotX(-ny * 8);
    };

    const onLeave = () => {
      rotX(0);
      rotY(0);
    };

    frame.addEventListener("pointermove", onMove, { passive: true });
    frame.addEventListener("pointerleave", onLeave);

    return () => {
      frame.removeEventListener("pointermove", onMove);
      frame.removeEventListener("pointerleave", onLeave);
      gsap.set(frame, { clearProps: "transform" });
    };
  }, []);

  return (
    <a
      ref={frameRef}
      className="work-visual-frame"
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Explore ${project.title} on GitHub`}
    >
      <div className="project-art-top mono">
        <span>WORK / {project.number}</span>
        <span>{project.telemetry}</span>
      </div>
      <ProjectVisual type={project.visual} />
      <span className="project-view mono">
        <span>Inspect repository</span>
        <ArrowUpRight size={14} />
      </span>
    </a>
  );
}

/**
 * Pinned scroll-scrubbed 3D showcase on desktop (>= 900px) with scrubbed
 * clip-path wipe transitions, 01/04 progress rail, and mobile stacked fallback.
 */
export function SelectedWorkShowcase({
  paused = false,
}: {
  paused?: boolean;
}) {
  const [filter, setFilter] = useState("All work");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(min-width: 900px)").matches
      : true,
  );

  const pinStageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const visibleProjects = projects.filter(
    (project) =>
      filter === "All work" ||
      (filter === "AI & interaction"
        ? project.group === "ai"
        : project.group === "web"),
  );

  const currentIndex = Math.min(
    activeIndex,
    Math.max(0, visibleProjects.length - 1),
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia("(min-width: 900px)");
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const isPinnedMode = isDesktop && !paused && visibleProjects.length > 1;

  useEffect(() => {
    triggerRef.current = null;

    const stage = pinStageRef.current;
    if (!stage || !isPinnedMode) {
      ScrollTrigger.refresh();
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-work-panel]", stage);
      if (panels.length <= 1) return;

      // Initial pinned states: panel 0 is 100% open; panels 1..n start clipped below.
      panels.forEach((panel, idx) => {
        if (idx === 0) {
          gsap.set(panel, {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            y: 0,
            opacity: 1,
            filter: "brightness(1)",
            zIndex: 2,
          });
        } else {
          gsap.set(panel, {
            clipPath: "inset(100% 0% 0% 0%)",
            scale: 0.96,
            y: 12,
            opacity: 1,
            filter: "brightness(1)",
            zIndex: idx + 2,
          });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: `+=${(panels.length - 1) * 95}%`,
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleY(${self.progress.toFixed(4)})`;
            }
            const nextIdx = Math.min(
              panels.length - 1,
              Math.floor(self.progress * panels.length),
            );
            setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        },
      });

      triggerRef.current = tl.scrollTrigger ?? null;

      for (let i = 0; i < panels.length - 1; i++) {
        const current = panels[i];
        const next = panels[i + 1];
        tl.to(
          current,
          {
            scale: 0.95,
            y: -14,
            filter: "brightness(0.42)",
            ease: "none",
            duration: 0.99,
          },
          i,
        )
          .to(
            current,
            {
              opacity: 0,
              ease: "none",
              duration: 0.01,
            },
            i + 0.99,
          )
          .to(
            next,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              y: 0,
              opacity: 1,
              ease: "none",
              duration: 1,
            },
            i,
          );
      }

      // Brief final dwell so panel 4 completes its wipe cleanly before unpinning.
      tl.to({}, { duration: 0.28, ease: "none" });
    }, stage);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      triggerRef.current = null;
      ctx.revert();
    };
  }, [filter, isPinnedMode, visibleProjects.length]);

  function jumpToProject(idx: number) {
    const st = triggerRef.current;
    if (!st || visibleProjects.length <= 1) return;
    const n = visibleProjects.length;
    const progress =
      idx === 0 ? 0.015 : idx >= n - 1 ? 0.94 : (idx / (n - 1)) * 0.91 + 0.02;
    const targetY = Math.min(
      st.end - 12,
      Math.max(st.start + 4, st.start + (st.end - st.start) * progress),
    );
    const lenis = getActiveLenis();
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 0.8 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }

  return (
    <section id="projects" className="work-section">
      <div className="work-header wrap">
        <ClipReveal>
          <div className="section-label mono">
            <span>01 / SELECTED WORK</span>
          </div>
          <div className="section-heading">
            <h2>
              Selected projects
              <br />
              <span className="muted-heading">with source code.</span>
            </h2>
          </div>
        </ClipReveal>

        <div className="project-toolbar">
          <div className="filters" role="group" aria-label="Filter projects">
            {FILTER_OPTIONS.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.94, y: 1 }}
                transition={SPRING_IMPULSE}
                aria-pressed={filter === item.id}
                onClick={() => {
                  setFilter(item.id);
                  setActiveIndex(0);
                }}
              >
                <span>{item.label}</span>
                {item.id === "All work" && (
                  <span className="filter-count mono">
                    {String(projects.length).padStart(2, "0")}
                  </span>
                )}
              </motion.button>
            ))}
          </div>
          <span className="mono result-count" aria-live="polite">
            {String(visibleProjects.length).padStart(2, "0")}{" "}
            {visibleProjects.length === 1 ? "project" : "projects"}
          </span>
        </div>
      </div>

      {isPinnedMode ? (
        <div ref={pinStageRef} className="work-pin-stage">
          <div className="work-pin-inner wrap">
            <aside className="work-rail" aria-label="Project sequence">
              <div className="work-counter mono">
                <span className="counter-active">
                  {String(currentIndex + 1).padStart(2, "0")}
                </span>
                <span className="counter-sep">/</span>
                <span>{String(visibleProjects.length).padStart(2, "0")}</span>
              </div>

              <div className="work-progress-track" aria-hidden="true">
                <span ref={progressBarRef} className="work-progress-fill" />
              </div>

              <div className="work-step-list">
                {visibleProjects.map((project, idx) => (
                  <button
                    key={project.title}
                    type="button"
                    className={`work-step-btn mono${
                      idx === currentIndex ? " is-active" : ""
                    }`}
                    onClick={() => jumpToProject(idx)}
                  >
                    <span>{project.number}</span>
                    <span>{project.title}</span>
                  </button>
                ))}
              </div>
            </aside>

            <div className="work-panels-viewport">
              {visibleProjects.map((project, idx) => (
                <article
                  key={project.title}
                  data-work-panel
                  className={`work-panel project-${project.visual}${
                    idx === currentIndex ? " is-current" : ""
                  }`}
                >
                  <div className="work-panel-visual">
                    <SpatialVisualFrame project={project} />
                  </div>

                  <div className="work-panel-info">
                    <div className="work-panel-meta mono">
                      <span>{project.number}</span>
                      <span>{project.category}</span>
                    </div>

                    <h3>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p>{project.description}</p>

                    <div className="tags">
                      {project.tags.map((tag) => (
                        <motion.span
                          key={tag}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.92, y: 1 }}
                          transition={SPRING_IMPULSE}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    <motion.a
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.96 }}
                      transition={SPRING_IMPULSE}
                      className="work-source-link mono"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>View source on GitHub</span>
                      <ArrowUpRight size={15} />
                    </motion.a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="work-stack wrap">
          {visibleProjects.map((project) => (
            <ClipReveal key={project.title}>
              <article className={`work-stack-row project-${project.visual}`}>
                <div className="work-panel-visual">
                  <SpatialVisualFrame project={project} />
                </div>

                <div className="work-panel-info">
                  <div className="work-panel-meta mono">
                    <span>{project.number}</span>
                    <span>{project.category}</span>
                  </div>

                  <h3>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.title}
                    </a>
                  </h3>

                  <p>{project.description}</p>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.92, y: 1 }}
                        transition={SPRING_IMPULSE}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  <a
                    className="work-source-link mono"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>View source on GitHub</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            </ClipReveal>
          ))}
        </div>
      )}

      <div id="github" className="github-workbench wrap">
        <motion.a
          className="github-profile-row"
          href={SOCIAL_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.99 }}
          transition={SPRING_IMPULSE}
        >
          <span className="github-profile-mark" aria-hidden="true">
            <Github size={18} />
          </span>
          <span>
            <strong>Dwij Kansagara</strong>
            <small>@DwijKansagara · Public repositories</small>
          </span>
          <span className="github-profile-cta mono">
            <span>Open GitHub</span>
            <ArrowUpRight size={15} />
          </span>
        </motion.a>
        <div className="github-hairline-box" aria-hidden="true">
          <Branches
            theme="dark"
            play={!paused}
            intensity={0.65}
            className="github-hairline-figure"
          />
        </div>
      </div>
    </section>
  );
}
