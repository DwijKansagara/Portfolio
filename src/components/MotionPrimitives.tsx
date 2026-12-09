"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_PHYSICS = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.8,
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function IstClock({
  className = "",
  showSeconds = false,
}: {
  className?: string;
  showSeconds?: boolean;
}) {
  const [time, setTime] = useState<string>("--:-- IST");

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: SITE_PROFILE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        ...(showSeconds ? { second: "2-digit" } : {}),
        hour12: false,
      }).format(new Date());
      setTime(`${formatted} IST`);
    };
    update();
    const id = setInterval(update, showSeconds ? 1000 : 15000);
    return () => clearInterval(id);
  }, [showSeconds]);

  return (
    <span className={`font-mono tabular-nums ${className}`} suppressHydrationWarning>
      {time}
    </span>
  );
}

export function CopyEmailButton({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "outline";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_PROFILE.socials.email}`;
    }
  };

  const base =
    variant === "dark"
      ? "border border-[#0c0f0a]/25 bg-transparent text-[#0c0f0a] hover:bg-[#0c0f0a]/10"
      : "border border-border bg-card/60 text-foreground hover:border-primary/60";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-transform active:scale-[0.98] ${base} ${className}`}
      aria-label="Copy email address"
    >
      <span>{copied ? "Copied email!" : SITE_PROFILE.socials.email}</span>
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4 opacity-75" />}
    </button>
  );
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
      <span className="inline-block h-px w-6 bg-border" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export function PeachCtaBanner() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
      <Reveal>
        <div className="rounded-[28px] bg-primary px-6 py-12 text-primary-foreground sm:rounded-[32px] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0c0f0a]/70">
            <span className="inline-block h-px w-6 bg-[#0c0f0a]/40" aria-hidden="true" />
            <span>What&apos;s Next?</span>
          </div>
          <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[1.02] tracking-tight text-[#0c0f0a] sm:text-6xl lg:text-7xl">
            Let&apos;s make <br />
            something{" "}
            <span className="font-serif italic font-normal">great.</span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0c0f0a] px-6 py-3 text-sm font-medium text-[#f3f3ec] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <CopyEmailButton variant="dark" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
