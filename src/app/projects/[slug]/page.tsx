import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Code2, ExternalLink } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { SafeProjectPreview } from "@/components/SafeProjectPreview";
import { InteractiveStage3D } from "@/components/motion/InteractiveStage3D";
import {
  MemoryCardItem,
  MemoryMediaCarousel3D,
} from "@/components/motion/MemoryMediaCarousel3D";
import { PeachCtaBanner, Reveal, SectionEyebrow } from "@/components/MotionPrimitives";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const memoryItems: MemoryCardItem[] = project.highlights.map((h, i) => ({
    id: `${project.slug}-h-${i}`,
    tag: `note 0${i + 1}`,
    title: project.title,
    note: h,
    image: i === 0 ? project.image : undefined,
    accent: project.accentColor,
  }));

  return (
    <article className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-12 lg:py-16">
      <Reveal>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to all projects</span>
        </Link>

        <div className="mt-8">
          <SectionEyebrow>{`${project.index} · ${project.category} · ${project.year}`}</SectionEyebrow>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-2xl italic leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              <span>Open live preview</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Code2 className="h-4 w-4" />
              <span>View on GitHub</span>
            </a>
          )}
        </div>
      </Reveal>

      {/* Interactive 3D Stage on Spiny3D or Real Screenshot / Editorial Preview */}
      <Reveal delay={0.06} className="mt-10">
        {project.slug === "spiny3d" ? (
          <InteractiveStage3D />
        ) : (
          <div className="overflow-hidden rounded-3xl border border-border bg-[#0f100e] shadow-2xl">
            <SafeProjectPreview
              project={project}
              className="h-[340px] w-full sm:h-[440px]"
            />
          </div>
        )}
      </Reveal>

      {/* Overview + Problem / Solution */}
      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Reveal className="space-y-6 lg:col-span-7" delay={0.08}>
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Overview
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/90">
              {project.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Challenge
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {project.problem}
              </p>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Engineering Approach
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {project.solution}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="space-y-6 lg:col-span-5" delay={0.14}>
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Architecture Highlights
            </h2>
            <ul className="mt-5 space-y-4">
              {project.highlights.map((item, idx) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <span className="font-mono text-xs text-primary">
                    0{idx + 1}
                  </span>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-border/60 pt-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Tech Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-xs text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* 3D Media / Architecture Card Deck */}
      <div className="mt-16">
        <SectionEyebrow>Interactive Highlights</SectionEyebrow>
        <MemoryMediaCarousel3D items={memoryItems} />
      </div>

      {/* Next Project */}
      <Reveal delay={0.1} className="mt-16 border-t border-border pt-10">
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group flex items-center justify-between rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/60 sm:p-8"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Next Project ({nextProject.index})
            </span>
            <p className="mt-2 font-display text-2xl font-semibold group-hover:text-primary sm:text-3xl">
              {nextProject.title}
            </p>
          </div>
          <ArrowRight className="h-6 w-6 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
        </Link>
      </Reveal>
    </article>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="pt-28">
      <Suspense
        fallback={
          <div className="mx-auto max-w-[1440px] px-4 py-20 font-mono text-xs text-muted-foreground sm:px-8 lg:px-12">
            Loading project case study...
          </div>
        }
      >
        <ProjectDetailContent params={params} />
      </Suspense>
      <PeachCtaBanner />
    </div>
  );
}
