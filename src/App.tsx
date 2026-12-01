import {
  createElement,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import gsap from "gsap";
import { motion, MotionConfig, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  GitBranch as Github,
  Camera as Instagram,
  X,
} from "lucide-react";
import { PORTFOLIO_EMAIL, SOCIAL_LINKS } from "./portfolio";
import PortfolioAssistant from "./PortfolioAssistant";
import { Navbar } from "./components/Navbar";
import { SelectedWorkShowcase } from "./components/SelectedWorkShowcase";
import { InteractiveLab } from "./components/InteractiveLab";
import { AgenticHero } from "./components/motion/AgenticHero";
import { LiquidCursor } from "./components/motion/LiquidCursor";
import { SmoothScroll } from "./components/motion/SmoothScroll";
import { scrollToSection } from "./components/motion/scrollManager";
import { SPRING_IMPULSE, canUsePointerEffects } from "./components/motion/motionConfig";
import "./App.css";

export { ProjectVisual } from "./ProjectVisual";

const CURRENT_YEAR = new Date().getFullYear();

const NAV_ITEMS = [
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Capabilities" },
  { id: "playground", label: "Terminal" },
] as const;

const HEADLINE_LINES = [
  { words: ["Web", "interfaces,"] },
  { words: ["local", "AI", "tools,"] },
  { words: ["and", "robotics."], mutedLine: true },
];

export default function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  const palette = useRef<HTMLDialogElement>(null);
  const magneticHeroRef = useRef<HTMLAnchorElement>(null);
  const magneticCtaRef = useRef<HTMLAnchorElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 32 });

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (palette.current?.open) palette.current.close();
        else palette.current?.showModal();
      }
      if (event.key === "Escape") {
        setMenu(false);
      }
    };
    document.addEventListener("keydown", onKey);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-18% 0px -58% 0px" },
    );

    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));

    return () => {
      document.removeEventListener("keydown", onKey);
      observer.disconnect();
      clearTimeout(copyTimer.current);
    };
  }, []);

  // Subtle magnetic cursor pull on primary hero & contact CTAs
  useEffect(() => {
    if (paused || !canUsePointerEffects()) return;

    const cleanups = [magneticHeroRef.current, magneticCtaRef.current].map(
      (btn, idx) => {
        if (!btn) return () => {};
        const strength = idx === 0 ? 0.16 : 0.28;
        const moveX = gsap.quickTo(btn, "x", { duration: 0.35, ease: "power3.out" });
        const moveY = gsap.quickTo(btn, "y", { duration: 0.35, ease: "power3.out" });

        const onMove = (event: PointerEvent) => {
          const rect = btn.getBoundingClientRect();
          const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
          const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
          moveX(dx);
          moveY(dy);
        };
        const onLeave = () => {
          moveX(0);
          moveY(0);
        };

        btn.addEventListener("pointermove", onMove, { passive: true });
        btn.addEventListener("pointerleave", onLeave);

        return () => {
          btn.removeEventListener("pointermove", onMove);
          btn.removeEventListener("pointerleave", onLeave);
          gsap.set(btn, { clearProps: "transform" });
        };
      },
    );

    return () => cleanups.forEach((fn) => fn());
  }, [paused]);

  function go(id: string) {
    scrollToSection(id, id === "home" ? 0 : -72);
    setMenu(false);
    palette.current?.close();
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
      setCopied(true);
      setCopyError(false);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  }

  function handleDraftSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const senderName = String(data.get("name") || "");
    const senderEmail = String(data.get("email") || "");
    const messageBody = String(data.get("message") || "");
    window.location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${encodeURIComponent(
      `Portfolio message from ${senderName}`,
    )}&body=${encodeURIComponent(
      `From: ${senderName} <${senderEmail}>\n\n${messageBody}`,
    )}`;
    setFormStatus(
      "Your email app will open with this draft. Send it there to deliver your message. If it does not open, copy the email address above. Your message stays here.",
    );
  }

  return (
    <MotionConfig reducedMotion={paused ? "always" : "never"}>
      <div className={`app ${paused ? "motion-paused" : ""}`}>
        <SmoothScroll paused={paused} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <motion.div
          className="reading-progress"
          style={{ scaleX: paused ? scrollYProgress : scaleX }}
        />

        <Navbar
          items={NAV_ITEMS}
          activeId={active}
          menuOpen={menu}
          onToggleMenu={() => setMenu((open) => !open)}
          onNavigate={go}
          onOpenCommand={() => palette.current?.showModal()}
        />

        <main id="main">
          <AgenticHero
            eyebrow="DWIJ KANSAGARA · RAJKOT, INDIA"
            headlineLines={HEADLINE_LINES}
            description="Building React interfaces, local AI tools, and robotics — every project open-source."
            paused={paused}
            actions={
              <>
                <motion.a
                  ref={magneticHeroRef}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.94 }}
                  transition={SPRING_IMPULSE}
                  className="button primary"
                  href="#projects"
                  onClick={(event) => {
                    event.preventDefault();
                    go("projects");
                  }}
                >
                  <span>Explore projects</span>
                  <ArrowDown size={16} />
                </motion.a>
                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_IMPULSE}
                  className="text-link"
                  href="#about"
                  onClick={(event) => {
                    event.preventDefault();
                    go("about");
                  }}
                >
                  <span>About Dwij</span>
                  <ArrowUpRight size={16} />
                </motion.a>
              </>
            }
            blueprintActions={
              <>
                <span className="button blueprint-cta">
                  <span>Explore projects</span>
                  <ArrowDown size={16} />
                </span>
                <span className="text-link blueprint-link">
                  <span>About Dwij</span>
                  <ArrowUpRight size={16} />
                </span>
              </>
            }
            footer={
              <>
                <a
                  href="#projects"
                  onClick={(event) => {
                    event.preventDefault();
                    go("projects");
                  }}
                >
                  <span>Scroll to explore</span>
                  <ArrowDown size={14} />
                </a>
                <span>04 Selected Works</span>
              </>
            }
          />

          <SelectedWorkShowcase paused={paused} />

          <InteractiveLab paused={paused} />

          <LiquidCursor disabled={paused} intensity="medium">
            <section id="contact" className="contact-section wrap">
              <div className="section-label mono">
                <span>06 / CONTACT</span>
              </div>

              <div className="contact-heading">
                <h2 className="contact-display">
                  START A{" "}
                  <span className="muted-heading">CONVERSATION.</span>
                </h2>
                <a
                  ref={magneticCtaRef}
                  className="contact-arrow"
                  href={`mailto:${PORTFOLIO_EMAIL}`}
                  aria-label="Email Dwij"
                >
                  <ArrowUpRight size={32} />
                </a>
              </div>

              <div className="contact-bottom">
                <div>
                  <p>
                    Use email for project questions, portfolio feedback, or a
                    privacy request.
                  </p>
                  <div className="email-row">
                    <a href={`mailto:${PORTFOLIO_EMAIL}`}>{PORTFOLIO_EMAIL}</a>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.88 }}
                      transition={SPRING_IMPULSE}
                      className="icon-button"
                      onClick={() => void copyEmail()}
                      aria-label={
                        copied ? "Email copied" : "Copy email address"
                      }
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                    </motion.button>
                  </div>
                  <span className="copy-status mono" role="status">
                    {copied
                      ? "Email copied to clipboard."
                      : copyError
                        ? "Please select and copy the email address above."
                        : ""}
                  </span>
                </div>

                <div className="social-links">
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    transition={SPRING_IMPULSE}
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} /> GitHub <ArrowUpRight size={14} />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    transition={SPRING_IMPULSE}
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram size={16} /> Instagram{" "}
                    <ArrowUpRight size={14} />
                  </motion.a>
                </div>
              </div>

              <details className="contact-compose">
                <summary>
                  <span>Prefer to compose an email draft here?</span>
                  <ArrowDown size={15} />
                </summary>
                <form onSubmit={handleDraftSubmit}>
                  <label>
                    Your name
                    <input
                      name="name"
                      required
                      maxLength={120}
                      autoComplete="name"
                    />
                  </label>
                  <label>
                    Your email address
                    <input
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                    />
                  </label>
                  <label className="full-width">
                    Message
                    <textarea
                      name="message"
                      required
                      maxLength={3000}
                      rows={4}
                    />
                  </label>
                  <label className="consent-row full-width">
                    <input name="privacy-consent" type="checkbox" required />
                    <span>
                      I understand that sending the email will share my name,
                      email address, and message with Dwij so he can reply, as
                      described in the <a href="/privacy/">Privacy Policy</a>.
                    </span>
                  </label>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    transition={SPRING_IMPULSE}
                    className="button primary"
                    type="submit"
                  >
                    <span>Review email draft</span>
                    <ArrowUpRight size={16} />
                  </motion.button>
                  <p role="status">
                    {formStatus ||
                      "Opens your email app; nothing is sent automatically."}
                  </p>
                </form>
              </details>
            </section>
          </LiquidCursor>
        </main>

        {createElement("dwij-engagement", { site: "portfolio" })}

        <footer className="footer wrap">
          <a
            className="brand"
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              go("home");
            }}
          >
            dwij<span className="brand-mark" aria-hidden="true">.</span>
          </a>

          <p className="mono">
            © {CURRENT_YEAR} DWIJ KANSAGARA
            <br />
            <span>INDIVIDUAL PORTFOLIO OPERATOR / RAJKOT, GUJARAT, INDIA</span>
          </p>

          <nav className="legal-links" aria-label="Legal information">
            <a href="/privacy/">Privacy</a>
            <a href="/terms/">Terms</a>
            <a href="/cookies/">Cookies</a>
            <a href="/refunds/">Refunds</a>
          </nav>

          <div className="footer-controls">
            <button
              type="button"
              className="footer-motion-toggle mono"
              onClick={() => setPaused((p) => !p)}
              aria-label={
                paused ? "Play ambient animation" : "Pause ambient animation"
              }
            >
              {paused ? "Resume motion" : "Pause motion"}
            </button>
            <button
              type="button"
              className="text-link footer-top"
              onClick={() => go("home")}
            >
              <span>Back to top</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </footer>

        <PortfolioAssistant />

        <dialog
          className="command-dialog"
          ref={palette}
          aria-labelledby="command-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) palette.current?.close();
          }}
        >
          <div className="command-head">
            <div>
              <span className="mono">TAKE A SHORTCUT</span>
              <h2 id="command-title">Where to?</h2>
            </div>
            <button
              type="button"
              className="icon-button"
              onClick={() => palette.current?.close()}
              aria-label="Close command menu"
            >
              <X size={18} />
            </button>
          </div>
          {[
            ...NAV_ITEMS.map((item) => [item.id, item.label] as const),
            ["github", "GitHub workbench"] as const,
            ["contact", "Get in touch"] as const,
          ].map(([id, label], index) => (
            <button
              type="button"
              className="command-option"
              key={id}
              onClick={() => go(id)}
            >
              <span>
                <span className="mono">0{index + 1}</span>
                {label}
              </span>
              <ArrowUpRight size={15} />
            </button>
          ))}
          <p className="mono">
            TAB TO NAVIGATE · ENTER TO SELECT · ESC TO CLOSE
          </p>
        </dialog>
      </div>
    </MotionConfig>
  );
}
