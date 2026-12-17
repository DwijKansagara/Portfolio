"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Box, Code2, ExternalLink, LayoutGrid } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  ProjectCategory,
  PROJECTS,
} from "@/data/projects";
import { SafeProjectPreview } from "./SafeProjectPreview";
import { CylinderCarousel3D } from "./motion/CylinderCarousel3D";
import { TiltCard3D } from "./motion/TiltCard3D";
import { SPRING_PHYSICS } from "./MotionPrimitives";

export function ProjectsArchiveClient() {
  const [selected, setSelected] = useState<ProjectCategory>("All");
  const [viewMode, setViewMode] = useState<"grid" | "cylinder">("grid");

  const filtered =
    selected === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selected);

  return (
    <div>
      {/* Filter & View Switcher Bar */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "text-primary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={SPRING_PHYSICS}
                    className="absolute inset-0 -z-10 rounded-full bg-primary"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center rounded-full border border-border bg-card p-1">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              viewMode === "grid"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Editorial Grid</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("cylinder")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              viewMode === "cylinder"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            <span>3D Cylinder</span>
          </button>
        </div>
      </div>

      {viewMode === "cylinder" ? (
        <CylinderCarousel3D projects={filtered} />
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project, idx) => (
            <TiltCard3D key={project.slug}>
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={SPRING_PHYSICS}
                className={`group flex h-full flex-col justify-between overflow-hidden rounded-3xl border transition-colors ${
                  idx % 4 === 1
                    ? "border-black/15 bg-[#f6f7f2] text-[#0c0f0a] hover:border-primary"
                    : "border-border bg-card text-card-foreground hover:border-primary/60"
                }`}
              >
                <div>
                  <div className="relative border-b border-border/60">
                    <SafeProjectPreview
                      project={project}
                      className="h-44 w-full"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-black/75 px-2.5 py-0.5 font-mono text-[10px] text-[#f9966c]">
                      {project.index}
                    </span>
                  </div>

                  <div className="p-6 pb-0">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-wider ${
                        idx % 4 === 1 ? "text-black/60" : "text-muted-foreground"
                      }`}
                    >
                      {project.category}
                    </span>
                    <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors group-hover:text-primary"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        idx % 4 === 1 ? "text-black/75" : "text-muted-foreground"
                      }`}
                    >
                      {project.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                            idx % 4 === 1
                              ? "border-black/15 bg-black/5 text-black/80"
                              : "border-border bg-background/60 text-muted-foreground"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`mt-6 flex items-center justify-between border-t p-6 pt-4 ${
                    idx % 4 === 1 ? "border-black/10" : "border-border/60"
                  }`}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold transition-colors hover:text-primary"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] opacity-75 hover:opacity-100"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] opacity-75 hover:opacity-100"
                      >
                        <Code2 className="h-3 w-3" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            </TiltCard3D>
          ))}
        </motion.div>
      )}
    </div>
  );
}
