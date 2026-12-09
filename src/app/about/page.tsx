import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { EDUCATION } from "@/data/education";
import { PeachCtaBanner, Reveal, SectionEyebrow } from "@/components/MotionPrimitives";
import {
  MemoryCardItem,
  MemoryMediaCarousel3D,
} from "@/components/motion/MemoryMediaCarousel3D";
import { LivePulseIndicator } from "@/components/motion/VectorMicroAnim";

const ABOUT_CARDS: MemoryCardItem[] = [
  {
    id: "ab-1",
    tag: "3d & webgl",
    title: "Spiny3D Mesh Studio",
    note: "Built a 360-degree Three.js volumetric mesh viewer with client-side magic-byte validation.",
    image: "/projects/spiny3d.png",
  },
  {
    id: "ab-2",
    tag: "voice agents",
    title: "Hey Clicky & Coucou",
    note: "Windows desktop AI companions powered by Google Gemini and low-level keyboard hooks.",
    image: "/projects/heyclicky.png",
  },
  {
    id: "ab-3",
    tag: "robotics",
    title: "ESP32 & 4-DOF Arm",
    note: "Exhibited microcontroller-driven robotics at Saint Paul's School, Rajkot.",
    accent: "#fbbf24",
  },
];

export const metadata: Metadata = {
  title: "About",
  description: SITE_PROFILE.bio,
};

export default function AboutPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12 lg:py-20">
        <Reveal>
          <SectionEyebrow>About</SectionEyebrow>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Building{" "}
            <span className="font-serif italic font-normal text-primary">
              software, AI &amp; robotics
            </span>{" "}
            from Rajkot.
          </h1>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg lg:col-span-7" delay={0.08}>
            <p>
              I&apos;m <strong className="text-foreground">{SITE_PROFILE.name}</strong>, a{" "}
              {SITE_PROFILE.age}-year-old {SITE_PROFILE.education.grade} student at{" "}
              <strong className="text-foreground">{SITE_PROFILE.education.school}</strong> in{" "}
              {SITE_PROFILE.location}.
            </p>
            <p>
              My work lives at the intersection of full-stack web interfaces,
              autonomous desktop AI voice agents, and microcontroller-driven hardware.
              Whether I&apos;m building a real-time Three.js 3D mesh viewer, wiring a
              4-DOF robotic arm on a breadboard, or auditing Lighthouse performance
              across production apps, I care about systems that feel responsive and
              purposeful.
            </p>
            <p>
              Outside of shipping repositories, I compete in mathematics olympiads
              (IOQM), regional CISCE chess tournaments, and national robotics and
              game-design challenges with IIT Madras and IIT Delhi.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
              >
                <span>Explore all projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/experience"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span>View milestones</span>
              </Link>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.14}>
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Quick Snapshot
                </p>
                <dl className="mt-4 divide-y divide-border/60 text-sm">
                  <div className="flex justify-between py-3">
                    <dt className="text-muted-foreground">Location</dt>
                    <dd className="font-medium">{SITE_PROFILE.location}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-muted-foreground">Education</dt>
                    <dd className="font-medium">{SITE_PROFILE.education.grade}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-muted-foreground">School</dt>
                    <dd className="font-medium">{SITE_PROFILE.education.school}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-muted-foreground">Status</dt>
                    <dd className="inline-flex items-center gap-2 font-medium text-emerald-500">
                      <LivePulseIndicator />
                      <span>{SITE_PROFILE.status}</span>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border-t border-border/60 pt-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Current Track
                </p>
                <p className="mt-2 text-sm text-foreground">
                  {EDUCATION[0].program} · {EDUCATION[1].institution} ({EDUCATION[1].period})
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 lg:px-12">
        <Reveal>
          <SectionEyebrow>Snapshot Reel</SectionEyebrow>
          <h2 className="mb-8 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Moments &amp;{" "}
            <span className="font-serif italic font-normal text-primary">
              builds
            </span>
          </h2>
        </Reveal>
        <MemoryMediaCarousel3D items={ABOUT_CARDS} />
      </section>

      <PeachCtaBanner />
    </div>
  );
}
