import type { Metadata } from "next";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { ContactForm } from "@/components/ContactForm";
import {
  CopyEmailButton,
  IstClock,
  Reveal,
  SectionEyebrow,
} from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Dwij Kansagara for full-stack web, AI agents, robotics collaborations, or competitions.",
};

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "@DwijKansagara",
    href: SITE_PROFILE.socials.github,
  },
  {
    label: "LinkedIn",
    handle: "dwij-kansagara",
    href: SITE_PROFILE.socials.linkedin,
  },
  {
    label: "Instagram",
    handle: SITE_PROFILE.socials.instagramHandle,
    href: SITE_PROFILE.socials.instagram,
  },
  {
    label: "Snapchat",
    handle: SITE_PROFILE.socials.snapchatHandle,
    href: SITE_PROFILE.socials.snapchat,
  },
];

export default function ContactPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12 lg:py-20">
        <Reveal>
          <SectionEyebrow>Contact</SectionEyebrow>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Let&apos;s build{" "}
            <span className="font-serif italic font-normal text-primary">
              something
            </span>{" "}
            together.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Reach out for collaborations, web or AI engineering experiments,
            robotics hackathons, or just to connect.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <Reveal className="space-y-6 lg:col-span-5" delay={0.1}>
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Direct Channels
                </p>
                <div className="mt-4 flex flex-col items-start gap-3">
                  <CopyEmailButton variant="outline" />

                  <a
                    href={`mailto:${SITE_PROFILE.socials.email}`}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Mail className="h-4 w-4 text-primary" />
                    <span>Open mail app ({SITE_PROFILE.socials.email})</span>
                  </a>

                  <a
                    href={SITE_PROFILE.socials.phoneHref}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Phone className="h-4 w-4 text-primary" />
                    <span>{SITE_PROFILE.socials.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-border/60 pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Social Profiles
                </p>
                <ul className="mt-4 divide-y divide-border/60">
                  {SOCIAL_LINKS.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between py-3 text-sm"
                      >
                        <span className="font-medium text-foreground group-hover:text-primary">
                          {s.label}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground group-hover:text-foreground">
                          <span>{s.handle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border/60 pt-5 flex items-center justify-between font-mono text-xs text-muted-foreground">
                <span>{SITE_PROFILE.location}</span>
                <IstClock showSeconds />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
