"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { EDITORIAL_EASE, IstClock } from "./MotionPrimitives";

const PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const ALL_ROUTES = [
  { href: "/", label: "Home", num: "01" },
  { href: "/about", label: "About", num: "02" },
  { href: "/projects", label: "Projects", num: "03" },
  { href: "/experience", label: "Milestones & Competitions", num: "04" },
  { href: "/skills", label: "Skills & Stack", num: "05" },
  { href: "/education", label: "Education", num: "06" },
  { href: "/contact", label: "Contact", num: "07" },
];

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-[70] flex justify-center px-3 sm:top-4">
        <div className="pointer-events-auto flex max-w-full items-center gap-1 rounded-full border border-white/15 bg-[#0d1117]/75 p-1.5 text-white shadow-[0_18px_50px_-20px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl backdrop-saturate-150">
          {/* Signature Animated Blinking Eyes Pill */}
          <Link
            href="/"
            className="group flex items-center rounded-full"
            aria-label={`Home — ${SITE_PROFILE.name}`}
          >
            <span className="grid h-10 place-items-center rounded-full bg-[#f4f1e8] px-3 transition-transform duration-300 group-hover:scale-[1.04]">
              <span aria-hidden="true" className="inline-flex items-center gap-[3px]">
                <span
                  className="grid h-[1.55rem] w-[1.15rem] animate-eye-blink place-items-center overflow-hidden rounded-[50%] bg-[#f4f5ef] ring-1 ring-black/25"
                  style={{ animationDelay: "0s" }}
                >
                  <span className="relative block h-[0.55rem] w-[0.55rem] rounded-full bg-[#101410]">
                    <span className="absolute left-[1px] top-[1px] h-[0.17rem] w-[0.17rem] rounded-full bg-white/90" />
                  </span>
                </span>
                <span
                  className="grid h-[1.55rem] w-[1.15rem] animate-eye-blink place-items-center overflow-hidden rounded-[50%] bg-[#f4f5ef] ring-1 ring-black/25"
                  style={{ animationDelay: "0.04s" }}
                >
                  <span className="relative block h-[0.55rem] w-[0.55rem] rounded-full bg-[#101410]">
                    <span className="absolute left-[1px] top-[1px] h-[0.17rem] w-[0.17rem] rounded-full bg-white/90" />
                  </span>
                </span>
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="ml-1 hidden items-center md:flex">
            {PRIMARY_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    active ? "text-white" : "text-white/65 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill-active"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-white/[0.16]"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <span
            aria-hidden="true"
            className="mx-1.5 hidden h-5 w-px bg-white/15 md:block"
          />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-[#0c0f0a] transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Menu className="h-4 w-4" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="nav-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-background/95 p-6 backdrop-blur-xl sm:p-12"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="font-mono text-sm uppercase tracking-[0.2em] text-foreground"
              >
                {SITE_PROFILE.name}
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <X className="h-4 w-4" />
                <span>Close</span>
              </button>
            </div>

            <div className="mx-auto w-full max-w-4xl py-8">
              <ul className="divide-y divide-border/60">
                {ALL_ROUTES.map((route, i) => {
                  const active =
                    route.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(route.href);
                  return (
                    <motion.li
                      key={route.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.04 * i,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <Link
                        href={route.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between py-4 sm:py-5"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-mono text-xs text-muted-foreground">
                            {route.num}
                          </span>
                          <span
                            className={`font-display text-2xl font-medium tracking-tight transition-colors sm:text-4xl ${
                              active
                                ? "text-primary"
                                : "text-foreground group-hover:text-primary"
                            }`}
                          >
                            {route.label}
                          </span>
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>{SITE_PROFILE.status}</span>
              </div>
              <div className="flex items-center gap-4">
                <span>{SITE_PROFILE.location}</span>
                <IstClock />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
