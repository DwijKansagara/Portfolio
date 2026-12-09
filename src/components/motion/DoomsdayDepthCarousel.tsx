"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { SafeProjectPreview } from "@/components/SafeProjectPreview";

/**
 * Perspective-angled 3D depth carousel with peeking left/right neighbor cards.
 */
export function DoomsdayDepthCarousel() {
  const items = getFeaturedProjects();
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + items.length) % items.length);
  const next = () => setActive((i) => (i + 1) % items.length);

  return (
    <div
      className="relative overflow-hidden py-8"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }}
      aria-label="Featured projects 3D depth carousel"
    >
      <div
        className="relative mx-auto flex h-[390px] max-w-5xl items-center justify-center sm:h-[430px]"
        style={{ perspective: "1400px" }}
      >
        {items.map((project, idx) => {
          let offset = idx - active;
          if (offset > items.length / 2) offset -= items.length;
          if (offset < -items.length / 2) offset += items.length;

          const isCenter = offset === 0;
          const isVisible = Math.abs(offset) <= 1;

          return (
            <motion.div
              key={project.slug}
              onClick={() => {
                if (!isCenter) setActive(idx);
              }}
              animate={{
                x: offset * 300,
                z: isCenter ? 0 : -120,
                rotateY: offset * -28,
                scale: isCenter ? 1 : 0.86,
                opacity: isVisible ? (isCenter ? 1 : 0.65) : 0,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              style={{
                transformStyle: "preserve-3d",
                zIndex: isCenter ? 20 : 10,
                pointerEvents: isVisible ? "auto" : "none",
              }}
              className={`group absolute w-[min(90vw,440px)] overflow-hidden rounded-3xl border bg-card shadow-2xl ${
                isCenter
                  ? "border-primary/60"
                  : "cursor-pointer border-border/70"
              }`}
            >
              <SafeProjectPreview project={project} className="h-48 w-full" />

              <div className="p-6">
                <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                  <span className="text-primary">{project.index}</span>
                  <span>{project.category}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {project.tagline}
                </p>
                {isCenter && (
                  <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    >
                      <span>Open case study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {project.techStack.slice(0, 2).join(" · ")}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous featured project"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Select ${item.title}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === active ? "w-6 bg-primary" : "w-1.5 bg-border"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next featured project"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
