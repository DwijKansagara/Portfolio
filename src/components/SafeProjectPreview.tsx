"use client";

import { useState } from "react";
import { Cpu, Gamepad2, Layers, Terminal } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface SafeProjectPreviewProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Renders a real captured screenshot if available and valid, or falls back
 * gracefully to a bespoke editorial code/hardware preview card so zero images 404.
 */
export function SafeProjectPreview({
  project,
  className = "h-44 w-full",
}: SafeProjectPreviewProps) {
  const [failed, setFailed] = useState(false);

  if (project.image && !failed) {
    return (
      <div
        className={`relative overflow-hidden bg-[#0f100e] ${className}`}
      >
        <img
          src={project.image}
          alt={`${project.title} live preview`}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          draggable={false}
        />
      </div>
    );
  }

  const Icon =
    project.category === "Robotics & Hardware"
      ? Cpu
      : project.category === "Games & Experiments"
        ? Gamepad2
        : project.category === "AI & Agents"
          ? Terminal
          : Layers;

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#121411] p-4 text-[#f3f3ec] ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 88% 18%, ${project.accentColor}2e, transparent 62%)`,
      }}
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#a8ada4]">
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>

      <div className="my-auto flex items-center gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-black/40"
          style={{ color: project.accentColor }}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-[#f3f3ec]">
            {project.title}
          </p>
          <p className="truncate font-mono text-[10px] text-[#a8ada4]">
            {project.techStack.slice(0, 3).join(" · ")}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-[#a8ada4]">
        <span>{project.repoName ? `github/${project.repoName}` : "hardware/build"}</span>
        <span style={{ color: project.accentColor }}>{project.index}</span>
      </div>
    </div>
  );
}
