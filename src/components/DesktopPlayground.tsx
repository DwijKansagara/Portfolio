"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FileText,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/projects";
import { SITE_PROFILE } from "@/data/profile";
import { SafeProjectPreview } from "./SafeProjectPreview";
import { GenieEffect } from "./motion/GenieEffect";
import { ProceduralCanvasArt } from "./motion/ProceduralCanvasArt";
import { IstClock } from "./MotionPrimitives";

const PLAYGROUND_SLUGS = [
  "spiny3d",
  "hey-clicky",
  "lumina-ai",
  "jarvis",
  "4-dof-robotic-arm",
  "celebria",
];

const FOLDER_POSITIONS = [
  "left-[31%] top-[6%] -rotate-2",
  "left-[52%] top-[9%] rotate-2",
  "left-[32%] top-[42%] rotate-1",
  "left-[53%] top-[45%] -rotate-2",
  "left-[72%] top-[67%] rotate-1",
  "left-[19%] top-[66%] -rotate-1",
];

function AnalogClockWidget() {
  const [angles, setAngles] = useState({ h: 300, m: 60, s: 0 });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const istStr = now.toLocaleTimeString("en-US", {
        timeZone: SITE_PROFILE.timezone,
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const [hh, mm, ss] = istStr.split(":").map(Number);
      setAngles({
        h: ((hh % 12) + mm / 60) * 30,
        m: (mm + ss / 60) * 6,
        s: ss * 6,
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const ticks = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div
      role="img"
      aria-label={`Analog clock showing the current time in ${SITE_PROFILE.location}`}
      className="h-full w-full"
    >
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]"
      >
        <rect
          x="1"
          y="1"
          width="98"
          height="98"
          rx="20"
          fill="#121512"
          stroke="rgb(255 255 255 / 0.12)"
        />
        {ticks.map((i) => {
          const isHour = i % 5 === 0;
          const rad = (i * 6 * Math.PI) / 180;
          const rOuter = 44;
          const rInner = isHour ? 38 : 41;
          const x1 = 50 + Math.sin(rad) * rInner;
          const y1 = 50 - Math.cos(rad) * rInner;
          const x2 = 50 + Math.sin(rad) * rOuter;
          const y2 = 50 - Math.cos(rad) * rOuter;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isHour ? "#f1f2ea" : "rgb(241 242 234 / 0.38)"}
              strokeWidth={isHour ? 1.3 : 0.6}
            />
          );
        })}
        {/* Hour hand */}
        <line
          x1="50"
          y1="50"
          x2={50 + Math.sin((angles.h * Math.PI) / 180) * 22}
          y2={50 - Math.cos((angles.h * Math.PI) / 180) * 22}
          stroke="#f3f3ec"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Minute hand */}
        <line
          x1="50"
          y1="50"
          x2={50 + Math.sin((angles.m * Math.PI) / 180) * 31}
          y2={50 - Math.cos((angles.m * Math.PI) / 180) * 31}
          stroke="#f3f3ec"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Second hand */}
        <line
          x1="50"
          y1="50"
          x2={50 + Math.sin((angles.s * Math.PI) / 180) * 34}
          y2={50 - Math.cos((angles.s * Math.PI) / 180) * 34}
          stroke="#f9966c"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <circle cx="50" cy="50" r="2.2" fill="#f9966c" />
      </svg>
    </div>
  );
}

export function DesktopPlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const featured = PROJECTS.filter((p) => PLAYGROUND_SLUGS.includes(p.slug));
  const [activeFolder, setActiveFolder] = useState<ProjectItem | null>(null);
  const [zMap, setZMap] = useState<Record<string, number>>({});
  const [topZ, setTopZ] = useState(20);
  const [burstKey, setBurstKey] = useState(0);
  const isDraggingRef = useRef(false);

  const bringToFront = (id: string) => {
    const next = topZ + 1;
    setTopZ(next);
    setZMap((prev) => ({ ...prev, [id]: next }));
  };

  return (
    <div className="space-y-6">
      {/* Desktop Interactive Playground matching kartikeyaa.me */}
      <div
        ref={containerRef}
        className="relative hidden h-[46rem] overflow-hidden rounded-[2rem] border border-[rgb(var(--line)/0.15)] bg-card/60 lg:block xl:h-[48rem]"
      >
        {/* Dotted Grid Background */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgb(var(--line) / 0.14) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />

        {/* Dual-Layer Mountain Silhouette at Bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 400"
            preserveAspectRatio="none"
            className="absolute -inset-x-[3%] bottom-0 h-[88%] w-[106%]"
          >
            <path
              fill="rgb(var(--line) / 0.045)"
              d="M0 400V250l70-34 90 48 96-96 84 70 86-56 110 96 100-130 96 100 80-58 104 92 98-112 100 86 84-62 96 78 96-52 130 90v110Z"
            />
          </svg>
          <svg
            viewBox="0 0 1440 400"
            preserveAspectRatio="none"
            className="absolute -inset-x-[4%] bottom-0 h-[62%] w-[108%]"
          >
            <path
              fill="rgb(var(--line) / 0.07)"
              d="M0 400V300l120-44 100 54 130-78 110 64 120-40 90 56 150-86 120 82 110-52 100 60 130-68 140 76v90Z"
            />
          </svg>
        </div>

        {/* Draggable Warm-Peach Sticky Note */}
        <motion.div
          drag
          dragConstraints={containerRef}
          dragElastic={0.08}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 26 }}
          onPointerDown={() => bringToFront("sticky")}
          style={{ zIndex: zMap["sticky"] ?? 20 }}
          whileHover={{ scale: 1.015 }}
          whileDrag={{ scale: 1.03, cursor: "grabbing" }}
          className="absolute left-[3%] top-[6%] w-[min(23rem,27%)] cursor-grab select-none -rotate-[2.5deg]"
        >
          <div className="relative rounded-md bg-[hsl(22_92%_84%)] p-5 text-[#0c0f0a] shadow-[0_26px_50px_-18px_rgba(0,0,0,0.55)] sm:p-6">
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 h-7 w-7 rounded-tl-md bg-gradient-to-br from-black/15 to-transparent"
            />
            <p className="font-display text-[1.45rem] font-semibold leading-[1.12] tracking-tight sm:text-[1.6rem]">
              I&apos;m {SITE_PROFILE.shortName}, a {SITE_PROFILE.age}-year-old{" "}
              {SITE_PROFILE.role}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-black/70 sm:text-sm">
              Studying at{" "}
              <strong className="font-semibold text-black">
                {SITE_PROFILE.education.school}
              </strong>
              , competing in{" "}
              <strong className="font-semibold text-black">IIT Madras</strong> &amp;{" "}
              <strong className="font-semibold text-black">IOQM</strong> —
              shipping 3D web apps, Gemini voice agents, and ESP32 robotics.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-black/15 px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-black hover:text-[hsl(22_92%_84%)]"
            >
              <ArrowUpRight className="h-4 w-4" />
              <span>Say hello</span>
            </Link>
          </div>
        </motion.div>

        {/* 4 Draggable & Clickable Project Folders with Real Live Screenshots */}
        {featured.map((project, idx) => (
          <motion.div
            key={project.slug}
            drag
            dragConstraints={containerRef}
            dragElastic={0.08}
            dragTransition={{ bounceStiffness: 300, bounceDamping: 26 }}
            onPointerDown={() => bringToFront(project.slug)}
            onDragStart={() => {
              isDraggingRef.current = true;
            }}
            onDragEnd={() => {
              setTimeout(() => {
                isDraggingRef.current = false;
              }, 80);
            }}
            onClick={() => {
              if (!isDraggingRef.current) setActiveFolder(project);
            }}
            style={{ zIndex: zMap[project.slug] ?? 12 + idx }}
            whileHover={{ y: -5, scale: 1.03 }}
            whileDrag={{ scale: 1.06, cursor: "grabbing" }}
            className={`group absolute w-[184px] cursor-grab select-none ${FOLDER_POSITIONS[idx]}`}
          >
            {/* Folder Tab */}
            <div className="h-3.5 w-16 rounded-t-lg bg-[#b4b9ab] transition-colors group-hover:bg-primary" />
            {/* Folder Pocket */}
            <div className="relative overflow-hidden rounded-b-xl rounded-tr-xl border border-black/15 bg-[#dfe2d8] p-2 text-[#0c0f0a] shadow-[0_22px_34px_-14px_rgba(0,0,0,0.65)]">
              {/* Real Screenshot Peeking Inside Folder */}
              <div className="relative mb-2 h-24 w-full overflow-hidden rounded-lg border border-black/10 bg-[#0f100e]">
                <SafeProjectPreview project={project} className="h-full w-full" />
                <span className="absolute left-2 top-2 rounded-full bg-black/75 px-2 py-0.5 font-mono text-[10px] text-[#f9966c]">
                  {project.index}
                </span>
              </div>
              <p className="truncate px-1 text-xs font-semibold tracking-tight text-[#0c0f0a]">
                {project.title}
              </p>
              <p className="truncate px-1 pb-0.5 font-mono text-[10px] text-black/60">
                {project.category}
              </p>
            </div>
          </motion.div>
        ))}

        {/* Draggable Analog Clock Widget */}
        <motion.div
          drag
          dragConstraints={containerRef}
          dragElastic={0.08}
          onPointerDown={() => bringToFront("clock")}
          style={{ zIndex: zMap["clock"] ?? 10 }}
          whileDrag={{ scale: 1.04, cursor: "grabbing" }}
          className="absolute right-[3%] top-[6%] w-[min(8rem,10%)] cursor-grab select-none"
        >
          <AnalogClockWidget />
        </motion.div>

        {/* Draggable Crisp White Status / Profile Card */}
        <motion.div
          drag
          dragConstraints={containerRef}
          dragElastic={0.08}
          onPointerDown={() => bringToFront("status")}
          style={{ zIndex: zMap["status"] ?? 14 }}
          whileDrag={{ scale: 1.03, cursor: "grabbing" }}
          className="absolute right-[3%] top-[40%] w-[265px] cursor-grab select-none rounded-2xl bg-[#f6f7f2] p-4 text-[#0c0f0a] shadow-[0_26px_50px_-18px_rgba(0,0,0,0.55)] rotate-1"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold">{SITE_PROFILE.name}</p>
              <p className="text-[11px] text-black/60">
                {SITE_PROFILE.location}
              </p>
            </div>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0c0f0a] font-mono text-[10px] font-bold text-[#f3f3ec]">
              {SITE_PROFILE.mark}
            </span>
          </div>
          <p className="mt-2.5 text-[11px] leading-relaxed text-black/75">
            {SITE_PROFILE.role} — shipping Next.js, Gemini AI, and ESP32
            robotics.
          </p>
          <div className="mt-3 flex items-center justify-between border-t border-black/10 pt-2 font-mono text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              {SITE_PROFILE.status}
            </span>
            <IstClock className="text-black/65" />
          </div>
        </motion.div>

        {/* Draggable Story / Resume Sheet */}
        <motion.div
          drag
          dragConstraints={containerRef}
          dragElastic={0.08}
          onPointerDown={() => bringToFront("dossier")}
          style={{ zIndex: zMap["dossier"] ?? 11 }}
          whileHover={{ scale: 1.05 }}
          whileDrag={{ scale: 1.07, cursor: "grabbing" }}
          className="absolute bottom-[13%] left-[10%] cursor-grab select-none"
        >
          <Link
            href="/about"
            className="flex flex-col items-center gap-1.5 rounded-xl bg-white/5 px-3.5 py-2.5 backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            <div className="flex h-14 w-11 items-center justify-center rounded-lg bg-[#f6f7f2] text-[#0c0f0a] shadow-md">
              <FileText className="h-5 w-5" />
            </div>
            <span className="font-mono text-[10px] text-foreground/85">
              Dwij_Story.md
            </span>
          </Link>
        </motion.div>

        {/* Bottom Command Pill + Celebrate Trigger */}
        <div className="pointer-events-auto absolute bottom-10 left-1/2 flex -translate-x-1/2 items-center gap-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 rounded-full border border-white/15 bg-[#1a1d19]/90 px-4 py-2 text-xs text-[#a8ada4] shadow-lg transition-colors hover:border-primary/60 hover:text-white"
          >
            <span>Message me...</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-white">
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setBurstKey((k) => k + 1)}
            aria-label="Celebrate with canvas fireworks"
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-[#1a1d19]/90 px-3.5 py-2 text-xs text-primary shadow-lg transition-transform hover:scale-105"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Celebrate</span>
          </button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("replay-preloader"))}
            aria-label="Replay loading intro"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1a1d19]/90 px-3.5 py-2 font-mono text-[11px] text-[#a8ada4] shadow-lg transition-colors hover:border-white/35 hover:text-white"
          >
            <span>Replay Intro</span>
          </button>
        </div>

        {/* Bottom Micro-Captions */}
        <div className="pointer-events-none absolute inset-x-6 bottom-3.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          <span>Drag anything · click a folder to open it</span>
          <span>
            {SITE_PROFILE.shortLocation} · <IstClock />
          </span>
        </div>
      </div>

      {/* Mobile / Touch Graceful Fallback (< lg) */}
      <div className="grid grid-cols-1 gap-4 lg:hidden">
        <div className="rounded-2xl bg-[hsl(22_92%_84%)] p-5 text-[#0c0f0a]">
          <p className="font-display text-lg font-semibold">
            I&apos;m {SITE_PROFILE.name}, a {SITE_PROFILE.age}-year-old{" "}
            {SITE_PROFILE.role}.
          </p>
          <p className="mt-2 text-xs text-black/75">{SITE_PROFILE.bio}</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {featured.map((project) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => setActiveFolder(project)}
              className="group overflow-hidden rounded-2xl border border-border bg-card text-left transition-colors hover:border-primary/60"
            >
              {project.image && (
                <div className="h-32 w-full overflow-hidden border-b border-border bg-[#0f100e]">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              )}
              <div className="p-4">
                <span className="font-mono text-[11px] text-primary">
                  {project.index}
                </span>
                <p className="mt-1 font-display text-base font-semibold">
                  {project.title}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {project.category}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Folder Preview Modal */}
      <AnimatePresence>
        {activeFolder && (
          <motion.div
            key="folder-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveFolder(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeFolder.title} preview`}
          >
            <GenieEffect className="w-full max-w-xl">
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full overflow-hidden rounded-3xl border border-border bg-card text-card-foreground shadow-2xl"
              >
                <div className="relative h-56 w-full overflow-hidden border-b border-border bg-[#0f100e]">
                  <SafeProjectPreview
                    project={activeFolder}
                    className="h-full w-full"
                  />
                </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-primary">
                      {activeFolder.index} / {activeFolder.category}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold">
                      {activeFolder.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveFolder(null)}
                    aria-label="Close project preview"
                    className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {activeFolder.overview}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeFolder.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-muted/60 px-3 py-1 font-mono text-[11px] text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/projects/${activeFolder.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
                  >
                    <span>Open case study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  {activeFolder.liveUrl && (
                    <a
                      href={activeFolder.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      <span>Live site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {activeFolder.githubUrl && (
                    <a
                      href={activeFolder.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
              </div>
            </GenieEffect>
          </motion.div>
        )}
      </AnimatePresence>
      <ProceduralCanvasArt burstKey={burstKey} />
    </div>
  );
}
