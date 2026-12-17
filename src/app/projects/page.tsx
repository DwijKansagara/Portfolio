import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { ProjectsArchiveClient } from "@/components/ProjectsArchiveClient";
import { PeachCtaBanner, Reveal, SectionEyebrow } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full archive of Dwij Kansagara's GitHub repositories, AI agents, 3D web apps, robotics hardware, and interactive experiments.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12 lg:py-20">
        <Reveal>
          <SectionEyebrow>Archive ({PROJECTS.length} Builds)</SectionEyebrow>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Every project &amp;{" "}
            <span className="font-serif italic font-normal text-primary">
              experiment.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            All public GitHub repositories from{" "}
            <span className="font-mono text-foreground">DwijKansagara</span>{" "}
            alongside hardware robotics builds, browser games, and multi-screen
            workspaces.
          </p>
        </Reveal>

        <div className="mt-12">
          <ProjectsArchiveClient />
        </div>
      </section>

      <PeachCtaBanner />
    </div>
  );
}
