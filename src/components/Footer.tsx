"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { IstClock } from "./MotionPrimitives";

const FOOTER_NAV = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Milestones" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
];

const FOOTER_SOCIALS = [
  { href: SITE_PROFILE.socials.github, label: "GitHub" },
  { href: SITE_PROFILE.socials.linkedin, label: "LinkedIn" },
  { href: `mailto:${SITE_PROFILE.socials.email}`, label: "Email" },
  { href: SITE_PROFILE.socials.instagram, label: "Instagram" },
  { href: SITE_PROFILE.socials.snapchat, label: "Snapchat" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background text-foreground">
      {/* Scrolling Keyword Marquee matching kartikeyaa.me */}
      <div className="border-y border-[rgb(var(--line)/0.15)] py-5">
        <div className="group flex w-full overflow-hidden mask-fade-x">
          <div className="animate-marquee flex w-max shrink-0 items-center">
            {[...SITE_PROFILE.marqueeKeywords, ...SITE_PROFILE.marqueeKeywords].map(
              (word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="mx-6 flex items-center gap-12 font-display text-xl font-semibold tracking-tight text-muted-foreground md:text-2xl"
                >
                  {word}
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-40"
                  />
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* 4-column editorial footer */}
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="display max-w-xs text-3xl">
            Full-stack &amp; AI builder crafting fast,{" "}
            <span className="serif text-gradient">purposeful</span> products.
          </p>
        </div>

        <div>
          <h4 className="eyebrow mb-5">Navigate</h4>
          <ul className="space-y-2.5">
            {FOOTER_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-base font-medium text-foreground/85 transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-5">Elsewhere</h4>
          <ul className="space-y-2.5">
            {FOOTER_SOCIALS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex items-center gap-1 text-base font-medium text-foreground/85 transition-colors hover:text-primary"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="eyebrow mb-5">Based in</h4>
          <p className="text-base font-medium text-foreground">
            {SITE_PROFILE.location}
          </p>
          <p className="text-xs text-muted-foreground">
            <IstClock showSeconds />
          </p>
          <p className="pt-2 font-mono text-xs text-emerald-500">
            ● {SITE_PROFILE.status}
          </p>
        </div>
      </div>

      {/* Giant Oversized Editorial Wordmark (Single Edge-to-Edge Line) */}
      <div className="wrap overflow-hidden pt-4">
        <div
          aria-hidden="true"
          className="select-none whitespace-nowrap font-display text-[clamp(2.35rem,9.1vw,8.4rem)] font-extrabold leading-[0.86] tracking-tighter text-foreground/[0.08]"
        >
          DWIJ KANSAGARA
        </div>
      </div>

      {/* Bottom Legal & Back to Top */}
      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-[rgb(var(--line)/0.14)] py-6 font-mono text-[11px] text-muted-foreground">
        <span>
          © 2026 {SITE_PROFILE.name}. Built with Next.js, Framer Motion &amp; Lenis.
        </span>
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("replay-preloader"))}
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            Replay intro
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
