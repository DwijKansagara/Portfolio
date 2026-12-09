import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { MILESTONES } from "@/data/milestones";
import { SKILL_CATEGORIES } from "@/data/skills";
import { HeroCanvas } from "@/components/HeroCanvas";
import { DesktopPlayground } from "@/components/DesktopPlayground";
import { PeachCtaBanner, Reveal } from "@/components/MotionPrimitives";
import { ShaderAtmosphere } from "@/components/motion/ShaderAtmosphere";
import { AgenticHero } from "@/components/motion/AgenticHero";
import { ClipPathReveal3D } from "@/components/motion/ClipPathReveal3D";
import { StickyAnnotations } from "@/components/motion/StickyAnnotations";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { DoomsdayDepthCarousel } from "@/components/motion/DoomsdayDepthCarousel";
import { KineticText } from "@/components/motion/KineticText";
import { LiquidRevealZone } from "@/components/motion/LiquidCursor";
import { ScrollCueVector } from "@/components/motion/VectorMicroAnim";

export default function HomePage() {
  const topMilestones = MILESTONES.slice(0, 3);

  return (
    <div>
      {/* 1. Full-Bleed Atmospheric Hero (1:1 kartikeyaa.me structure + GPU shader + agentic grid) */}
      <section className="relative h-svh min-h-[34rem]">
        <div className="sticky top-0 h-svh min-h-[34rem] overflow-hidden bg-[#0f4c8a]">
          <HeroCanvas />
          <ShaderAtmosphere />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_34%_at_50%_41%,rgba(6,28,62,0.36),transparent_78%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/60 to-transparent"
          />

          <AgenticHero>
            <div className="absolute inset-0 z-10 flex items-center justify-center pb-[18svh] pt-20 text-white [filter:drop-shadow(0_2px_20px_rgba(6,28,62,0.5))]">
              <div className="wrap">
                <LiquidRevealZone
                  className="mx-auto max-w-[72rem] text-balance text-center"
                  revealLayer={
                    <div className="flex h-full w-full items-center justify-center text-[#f9966c]">
                      <div className="display text-[clamp(2.1rem,min(5.3vw,11.5svh),6.1rem)]">
                        <span className="block">
                          Hi, I&apos;m {SITE_PROFILE.shortName}
                        </span>
                        <span className="block">
                          Full-Stack, AI &amp; Robotics.
                        </span>
                      </div>
                    </div>
                  }
                >
                  <h1 className="display text-[clamp(2.1rem,min(5.3vw,11.5svh),6.1rem)]">
                    <span className="block">
                      <KineticText
                        text={`Hi, I'm ${SITE_PROFILE.shortName}`}
                        accentWord={SITE_PROFILE.shortName}
                        immediate
                      />
                    </span>
                    <span className="block">
                      <KineticText text="Full-Stack, AI & Robotics." immediate />
                    </span>
                  </h1>
                </LiquidRevealZone>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-[16svh] z-10 px-6 text-center text-white [filter:drop-shadow(0_2px_20px_rgba(6,28,62,0.5))]">
              <p className="font-serif text-[clamp(1.55rem,min(3.6vw,7svh),3.6rem)] leading-[1.18] tracking-[-0.01em] text-balance">
                <span className="block">From the first query to the final deploy,</span>
                <span className="block">
                  I build what runs on your{" "}
                  <span className="relative inline-block serif">
                    screen
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 100 8"
                      preserveAspectRatio="none"
                      className="absolute -bottom-[0.12em] left-0 h-[0.18em] w-full text-primary"
                    >
                      <path
                        d="M2 5.5 Q 50 1 98 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  and on your{" "}
                  <span className="relative inline-block serif">
                    desk
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 100 8"
                      preserveAspectRatio="none"
                      className="absolute -bottom-[0.12em] left-0 h-[0.18em] w-full text-primary"
                    >
                      <path
                        d="M2 5.5 Q 50 1 98 5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  .
                </span>
              </p>
            </div>

            <div className="pointer-events-none absolute bottom-5 left-1/2 z-10 -translate-x-1/2">
              <ScrollCueVector />
            </div>
          </AgenticHero>
        </div>
      </section>

      {/* 2. Introduction / Builder Philosophy */}
      <section className="wrap py-20 md:py-36">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
          <Reveal>
            <p className="eyebrow">{SITE_PROFILE.philosophy.eyebrow}</p>
          </Reveal>
          <StickyAnnotations label="built from scratch in Rajkot" />
        </div>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <Reveal delay={0.05}>
            <h2 className="display text-[clamp(2.4rem,5.4vw,5.4rem)]">
              {SITE_PROFILE.philosophy.headlineStart}{" "}
              <span className="serif text-gradient">
                {SITE_PROFILE.philosophy.headlineItalicOne}
              </span>
              {SITE_PROFILE.philosophy.headlineMiddle}{" "}
              <span className="serif text-gradient">
                {SITE_PROFILE.philosophy.headlineItalicTwo}
              </span>
            </h2>
          </Reveal>

          <Reveal className="space-y-6" delay={0.12}>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              {SITE_PROFILE.philosophy.copy}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton>
                <Link href="/about" className="btn btn-primary">
                  <span>Read my story</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
              <Link href="/contact" className="btn btn-ghost">
                <span>Get in touch</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Selected Work + Interactive Desktop Playground + Doomsday 3D Depth Carousel */}
      <section className="wrap pb-24 pt-4 md:pb-36">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-12">
          <Reveal>
            <LiquidRevealZone
              revealLayer={
                <div className="pt-8">
                  <h2 className="display text-[clamp(2.5rem,8.5vw,8.5rem)] text-[#f9966c]">
                    <span className="block">Things I&apos;ve</span>
                    <span className="block serif">shipped</span>
                  </h2>
                </div>
              }
            >
              <p className="eyebrow mb-5">Selected work</p>
              <h2 className="display text-[clamp(2.5rem,8.5vw,8.5rem)]">
                <span className="block">Things I&apos;ve</span>
                <span className="block serif text-gradient">shipped</span>
              </h2>
            </LiquidRevealZone>
          </Reveal>

          <Reveal delay={0.08}>
            <Link href="/projects" className="btn btn-ghost">
              <span>All projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <ClipPathReveal3D>
          <DesktopPlayground />
        </ClipPathReveal3D>

        <div className="mt-16">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow">Interactive 3D Spotlight</p>
            <StickyAnnotations label="60fps GPU-accelerated" />
          </div>
          <DoomsdayDepthCarousel />
        </div>
      </section>

      {/* 4. Milestones & Competitions */}
      <section className="wrap pb-24 md:pb-36">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-12">
          <Reveal>
            <p className="eyebrow mb-5">Milestones</p>
            <h2 className="display text-[clamp(2.5rem,7.2vw,7.2rem)]">
              <span className="block">Where I&apos;ve</span>
              <span className="block serif text-gradient">competed</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <Link href="/experience" className="btn btn-ghost">
              <span>Full milestones</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="divide-y divide-[rgb(var(--line)/0.14)] border-y border-[rgb(var(--line)/0.14)]">
          {topMilestones.map((item, idx) => (
            <Reveal key={item.id} delay={0.04 * idx}>
              <div className="grid grid-cols-1 gap-3 py-7 transition-colors hover:bg-[rgb(var(--line)/0.025)] md:grid-cols-12 md:items-center md:px-3">
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground md:col-span-2">
                  {item.period}
                </div>
                <div className="md:col-span-6">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.organization}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground md:col-span-4 md:justify-end">
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-primary" />
                  <span>{item.outcome}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. 4-Category Skills Matrix */}
      <section className="wrap pb-24 md:pb-36">
        <Reveal>
          <p className="eyebrow mb-5">Toolkit</p>
          <h2 className="display text-[clamp(2.5rem,7.2vw,7.2rem)]">
            <span className="block">Tools I</span>
            <span className="block serif text-gradient">build with</span>
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-[rgb(var(--line)/0.14)] border-y border-[rgb(var(--line)/0.14)]">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.index} delay={0.04 * idx}>
              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-center">
                <div className="font-mono text-xs text-muted-foreground md:col-span-1">
                  {cat.index}
                </div>
                <div className="font-display text-2xl font-semibold md:col-span-4">
                  {cat.title}
                </div>
                <div className="text-sm text-muted-foreground md:col-span-7">
                  {cat.items.join(" / ")}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <MagneticButton>
            <Link href="/skills" className="btn btn-ghost">
              <span>See the full skillset</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </MagneticButton>
        </Reveal>
      </section>

      {/* 6. Peach-Coral CTA Banner */}
      <PeachCtaBanner />
    </div>
  );
}
