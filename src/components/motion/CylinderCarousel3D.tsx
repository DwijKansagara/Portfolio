"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { SafeProjectPreview } from "@/components/SafeProjectPreview";

/**
 * 3D cylindrical rotating project gallery using exact cylinder tangent radius math.
 */
export function CylinderCarousel3D({ projects }: { projects: ProjectItem[] }) {
  const items = projects.slice(0, 8);
  const count = Math.max(items.length, 3);
  const cardWidth = 260;
  const radius = Math.round(cardWidth / 2 / Math.tan(Math.PI / count)) + 48;
  const stepAngle = 360 / count;

  const [step, setStep] = useState(0);

  const rotateBy = (delta: number) => setStep((s) => s + delta);

  return (
    <div className="relative py-8">
      <div
        className="mx-auto flex h-[380px] items-center justify-center overflow-hidden"
        style={{ perspective: "1400px" }}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) > 12 || Math.abs(e.deltaY) > 25) {
            rotateBy(e.deltaY > 0 || e.deltaX > 0 ? 1 : -1);
          }
        }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragEnd={(_, info) => {
            if (info.offset.x < -30) rotateBy(1);
            else if (info.offset.x > 30) rotateBy(-1);
          }}
          animate={{ rotateY: -step * stepAngle }}
          transition={{ type: "spring", stiffness: 210, damping: 26 }}
          style={{
            transformStyle: "preserve-3d",
            width: `${cardWidth}px`,
            height: "310px",
          }}
          className="relative cursor-grab active:cursor-grabbing"
        >
          {items.map((project, i) => (
            <div
              key={project.slug}
              style={{
                transform: `rotateY(${i * stepAngle}deg) translateZ(${radius}px)`,
                backfaceVisibility: "hidden",
              }}
              className="group absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
            >
              <SafeProjectPreview project={project} className="h-36 w-full" />
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="font-mono text-[10px] text-primary">
                    {project.index} · {project.category}
                  </span>
                  <h3 className="mt-1 truncate font-display text-base font-semibold">
                    {project.title}
                  </h3>
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:text-primary"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => rotateBy(-1)}
          aria-label="Rotate cylinder left"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card hover:border-primary"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <span className="font-mono text-xs text-muted-foreground">
          Drag or scroll to orbit 3D cylinder
        </span>
        <button
          type="button"
          onClick={() => rotateBy(1)}
          aria-label="Rotate cylinder right"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card hover:border-primary"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
