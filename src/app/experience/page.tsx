import type { Metadata } from "next";
import { MILESTONES } from "@/data/milestones";
import { PeachCtaBanner, Reveal, SectionEyebrow } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Milestones & Competitions",
  description:
    "Competitions, certifications, olympiads, robotics exhibitions, and engineering milestones by Dwij Kansagara.",
};

export default function ExperiencePage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12 lg:py-20">
        <Reveal>
          <SectionEyebrow>Milestones &amp; Competitions</SectionEyebrow>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Where I&apos;ve{" "}
            <span className="font-serif italic font-normal text-primary">
              competed
            </span>{" "}
            &amp; built.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            National olympiads, IIT Madras &amp; IIT Delhi programs, regional
            chess tournaments, and hands-on school engineering exhibitions.
          </p>
        </Reveal>

        <div className="mt-14 divide-y divide-border border-y border-border">
          {MILESTONES.map((item, idx) => (
            <Reveal key={item.id} delay={0.04 * idx}>
              <article className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-primary">
                    {item.period}
                  </span>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {item.organization}
                  </p>
                </div>

                <div className="space-y-3 lg:col-span-6">
                  <h2 className="font-display text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-3 lg:text-right">
                  <span className="inline-block rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-foreground">
                    {item.outcome}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <PeachCtaBanner />
    </div>
  );
}
