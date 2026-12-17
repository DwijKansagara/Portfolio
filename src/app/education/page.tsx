import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS_AND_PROGRAMS, EDUCATION } from "@/data/education";
import { PeachCtaBanner, Reveal, SectionEyebrow } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic journey at Saint Paul's School, Rajkot (Class X ICSE) and IIT Madras School Connect certification.",
};

export default function EducationPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12 lg:py-20">
        <Reveal>
          <SectionEyebrow>Academic Journey</SectionEyebrow>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Education &amp;{" "}
            <span className="font-serif italic font-normal text-primary">
              certifications.
            </span>
          </h1>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.institution} delay={0.06 * idx}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-primary">{edu.period}</span>
                    <span className="rounded-full border border-border px-3 py-0.5 text-[11px] text-muted-foreground">
                      {edu.status}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
                    {edu.institution}
                  </h2>
                  <p className="mt-1 text-base font-medium text-foreground/90">
                    {edu.program}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {edu.location}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-border/60 pt-5 text-sm text-muted-foreground">
                    {edu.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="text-primary">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <SectionEyebrow>Programs &amp; Qualifiers</SectionEyebrow>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                Certifications &amp;{" "}
                <span className="font-serif italic font-normal text-primary">
                  competitions
                </span>
              </h2>
            </Reveal>

            <Link
              href="/experience"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              <span>All milestones</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {CERTIFICATIONS_AND_PROGRAMS.map((cert, idx) => (
              <Reveal key={cert.title} delay={0.04 * idx}>
                <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-center">
                  <div className="font-mono text-xs text-primary md:col-span-2">
                    {cert.year}
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="font-display text-xl font-semibold">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {cert.issuer}
                    </p>
                  </div>
                  <div className="text-sm text-muted-foreground md:col-span-5 md:text-right">
                    {cert.detail}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PeachCtaBanner />
    </div>
  );
}
