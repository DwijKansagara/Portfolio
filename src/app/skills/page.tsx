import type { Metadata } from "next";
import { SKILL_CATEGORIES } from "@/data/skills";
import { SkillBars } from "@/components/SkillBars";
import { PeachCtaBanner, Reveal, SectionEyebrow } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Frontend, AI/ML voice agents, embedded robotics, and deployment tooling used by Dwij Kansagara.",
};

export default function SkillsPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12 lg:py-20">
        <Reveal>
          <SectionEyebrow>Skills Matrix</SectionEyebrow>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Tools &amp;{" "}
            <span className="font-serif italic font-normal text-primary">
              technologies
            </span>{" "}
            I build with.
          </h1>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.index} delay={0.05 * idx}>
              <div className="h-full rounded-3xl border border-border bg-card p-6 sm:p-8">
                <div className="flex items-center justify-between font-mono text-xs text-primary">
                  <span>{cat.index}</span>
                  <span className="text-muted-foreground">
                    {cat.items.length} tools
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold">
                  {cat.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {cat.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-background/70 px-3.5 py-1.5 font-mono text-xs text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Where I'm strongest */}
        <div className="mt-20">
          <Reveal>
            <SectionEyebrow>Breakdown</SectionEyebrow>
            <h2 className="mb-8 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              Where I&apos;m{" "}
              <span className="font-serif italic font-normal text-primary">
                strongest
              </span>
            </h2>
          </Reveal>
          <SkillBars />
        </div>
      </section>

      <PeachCtaBanner />
    </div>
  );
}
