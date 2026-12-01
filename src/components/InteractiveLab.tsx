import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Dog,
  GitBranch as Github,
  LocateFixed,
  MapPin,
  Mic2,
  Terminal,
  UserRound,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  PORTFOLIO_EMAIL,
  capabilityGroups,
  faqEntries,
  journeySteps,
  projects,
  skills,
} from "../portfolio";
import { ClipReveal } from "./motion/ClipReveal";
import { SPRING_IMPULSE } from "./motion/motionConfig";

const BIO_WORDS =
  "I’m Dwij, a student developer based in Rajkot, Gujarat. I learn software by building working projects and publishing their source code. My current work covers React interfaces, Python automation, voice interaction, TensorFlow experiments, and entry-level robotics.".split(
    " ",
  );

function DwijAvatar() {
  return (
    <svg
      className="dwij-avatar"
      viewBox="0 0 420 330"
      role="img"
      aria-label="Illustrated avatar of Dwij Kansagara"
    >
      <defs>
        <linearGradient id="avatar-bg" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#121216" />
          <stop offset="1" stopColor="#050506" />
        </linearGradient>
      </defs>
      <rect width="420" height="330" rx="0" fill="url(#avatar-bg)" />
      <circle cx="350" cy="58" r="74" fill="var(--accent)" opacity=".12" />
      <path
        d="M-20 300c91-80 173-83 260-23 64 44 130 39 202-9v83H-20Z"
        fill="var(--accent)"
        opacity=".14"
      />
      <g className="avatar-body">
        <path d="M102 330c8-80 50-116 108-116s101 36 109 116Z" fill="#ff2d55" />
        <path d="M170 211h80v54c-20 22-59 22-80 0Z" fill="#a96849" />
      </g>
      <g className="avatar-head">
        <path
          d="M131 103c2-61 37-86 82-86 51 0 85 30 84 91l-9 87c-6 48-37 74-78 74-42 0-72-28-77-76Z"
          fill="#b97855"
        />
        <path
          d="M126 123c-8-44 1-91 42-109 40-18 96-8 121 31 15 23 10 62 2 81l-16-54c-32 9-71 0-91-15-4 27-23 51-58 66Z"
          fill="#0d0d10"
        />
        <path
          d="M141 79c18-51 93-70 137-24-39-18-96-5-137 24Z"
          fill="#1b1b20"
        />
        <path
          d="M148 130h53c7 0 12 5 12 12v24c0 7-5 12-12 12h-42c-9 0-16-6-17-15l-3-22c-1-6 3-11 9-11Zm124 0h-53c-7 0-12 5-12 12v24c0 7 5 12 12 12h42c9 0 16-6 17-15l3-22c1-6-3-11-9-11Z"
          fill="#f6f6f7"
          fillOpacity=".14"
          stroke="#050506"
          strokeWidth="8"
        />
        <path
          d="M210 145h8"
          stroke="#050506"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <g className="avatar-eyes" fill="#050506">
          <ellipse cx="177" cy="151" rx="7" ry="9" />
          <ellipse cx="244" cy="151" rx="7" ry="9" />
        </g>
        <path
          d="M211 154c-4 13-6 25-2 31 3 4 8 5 14 2"
          fill="none"
          stroke="#8d533d"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M189 208c14 9 31 9 45 0"
          fill="none"
          stroke="#713b36"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
      <g
        className="avatar-spark"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="4"
        strokeLinecap="round"
      >
        <path d="M335 109v28m-14-14h28m-24-10 20 20m0-20-20 20" />
      </g>
      <text
        x="25"
        y="42"
        fill="#f6f6f7"
        fontSize="12"
        fontFamily="monospace"
        letterSpacing="3"
      >
        DWIJ / DRAWN IN CODE
      </text>
    </svg>
  );
}

function DwijMascot() {
  return (
    <svg
      className="dwij-mascot"
      viewBox="0 0 220 190"
      role="img"
      aria-label="Pixel, Dwij's curious robot dog mascot"
    >
      <g className="mascot-tail">
        <path
          d="M171 122c31-13 39-33 25-47"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="197" cy="74" r="8" fill="var(--accent)" />
      </g>
      <g className="mascot-body">
        <rect
          x="63"
          y="87"
          width="109"
          height="72"
          rx="32"
          fill="var(--bg-canvas)"
          stroke="currentColor"
          strokeWidth="5"
        />
        <rect
          x="70"
          y="151"
          width="28"
          height="30"
          rx="12"
          fill="var(--bg-canvas)"
          stroke="currentColor"
          strokeWidth="5"
        />
        <rect
          x="137"
          y="151"
          width="28"
          height="30"
          rx="12"
          fill="var(--bg-canvas)"
          stroke="currentColor"
          strokeWidth="5"
        />
        <path d="M105 112h29l-4 27h-21z" fill="var(--accent)" />
        <circle cx="119" cy="123" r="5" fill="#050506" />
      </g>
      <g className="mascot-head">
        <path
          d="M61 39 43 13c-5-7-15-3-14 6l5 52"
          fill="var(--accent)"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="m152 38 16-25c5-8 16-4 15 5l-4 55"
          fill="var(--bg-canvas)"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <rect
          x="39"
          y="33"
          width="139"
          height="91"
          rx="43"
          fill="var(--bg-canvas)"
          stroke="currentColor"
          strokeWidth="5"
        />
        <circle className="mascot-eye" cx="81" cy="72" r="15" fill="#fff" />
        <circle className="mascot-eye" cx="138" cy="72" r="15" fill="#fff" />
        <circle className="mascot-pupil" cx="85" cy="75" r="6" fill="#050506" />
        <circle className="mascot-pupil" cx="142" cy="75" r="6" fill="#050506" />
        <path d="M101 93h18l-9 9z" fill="var(--accent)" />
        <path
          d="M110 102c-2 11-13 13-21 7m21-7c2 11 13 13 21 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          className="mascot-antenna"
          d="M108 34V15"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle
          className="mascot-antenna"
          cx="108"
          cy="10"
          r="8"
          fill="var(--accent)"
        />
      </g>
      <g className="mascot-paw">
        <path
          d="M51 112c-25 1-32-22-18-37"
          fill="none"
          stroke="currentColor"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <circle
          cx="31"
          cy="74"
          r="9"
          fill="var(--accent)"
          stroke="currentColor"
          strokeWidth="4"
        />
      </g>
    </svg>
  );
}

const capabilityIcons = {
  frontend: Code2,
  ai: Cpu,
  systems: Github,
} as const;

export function InteractiveLab({ paused = false }: { paused?: boolean }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeKeyPulse, setActiveKeyPulse] = useState<number | null>(null);
  const [distanceStatus, setDistanceStatus] = useState("How far are you from me?");
  const [command, setCommand] = useState("");
  const [litSteps, setLitSteps] = useState(0);
  const [history, setHistory] = useState([
    {
      command: "hello",
      response:
        "Welcome to my little corner of the internet. Type help to explore.",
    },
  ]);

  const bioRef = useRef<HTMLParagraphElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const genieRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const spineFillRef = useRef<HTMLSpanElement>(null);
  const terminalBody = useRef<HTMLDivElement>(null);
  const audioContext = useRef<AudioContext | null>(null);
  const soundEnabledRef = useRef(true);
  const pulseTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    terminalBody.current?.scrollTo({ top: terminalBody.current.scrollHeight });
  }, [history]);

  // Scrubbed animations: Bio word highlight, Velocity Marquee, #5 Genie Terminal, Timeline Spine
  useEffect(() => {
    if (
      paused ||
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Scroll-scrubbed word-by-word bio highlight
      if (bioRef.current) {
        const words = bioRef.current.querySelectorAll<HTMLElement>("[data-scrub-word]");
        if (words.length) {
          gsap.fromTo(
            words,
            { color: "#4a4a52" },
            {
              color: "#ffffff",
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: bioRef.current,
                start: "top 82%",
                end: "bottom 42%",
                scrub: 0.5,
              },
            },
          );
        }
      }

      // 2. Scroll-velocity skewed kinetic marquee
      if (marqueeTrackRef.current) {
        const track = marqueeTrackRef.current;
        const skewTo = gsap.quickTo(track, "skewX", {
          duration: 0.35,
          ease: "power3.out",
        });

        gsap.to(track, {
          xPercent: -50,
          duration: 24,
          repeat: -1,
          ease: "none",
        });

        ScrollTrigger.create({
          trigger: track,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const vel = Math.max(-8, Math.min(8, self.getVelocity() / 220));
            skewTo(vel);
          },
        });
      }

      // 3. #5 Genie Scroll elastic perspective terminal pull-in
      if (genieRef.current) {
        gsap.fromTo(
          genieRef.current,
          {
            scale: 0.85,
            rotationX: 12,
            y: 48,
            opacity: 0.35,
            transformPerspective: 1100,
            transformOrigin: "center bottom",
          },
          {
            scale: 1,
            rotationX: 0,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: genieRef.current,
              start: "top 92%",
              end: "center 58%",
              scrub: 0.7,
            },
          },
        );
      }

      // 4. Scrubbed Engineering Story timeline spine + active milestone ignition
      if (timelineRef.current && spineFillRef.current) {
        ScrollTrigger.create({
          trigger: timelineRef.current,
          start: "top 72%",
          end: "bottom 60%",
          scrub: true,
          onUpdate: (self) => {
            if (spineFillRef.current) {
              spineFillRef.current.style.transform = `scaleY(${self.progress.toFixed(4)})`;
            }
            const nextLit =
              self.progress > 0.78 ? 2 : self.progress > 0.42 ? 1 : 0;
            setLitSteps((prev) => (prev === nextLit ? prev : nextLit));
          },
        });
      }
    });

    return () => ctx.revert();
  }, [paused]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      const soundIndex = ["d", "w", "i", "j"].indexOf(event.key.toLowerCase());
      if (
        soundIndex >= 0 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !event.repeat &&
        !event.isComposing &&
        !(
          target instanceof HTMLElement &&
          (target.isContentEditable ||
            target.closest(
              "input, textarea, select, [contenteditable]:not([contenteditable='false'])",
            ))
        )
      ) {
        void playKeySound(soundIndex);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimeout(pulseTimer.current);
      if (audioContext.current?.state !== "closed") {
        void audioContext.current?.close().catch(() => {});
      }
    };
  }, []);

  async function playKeySound(index: number) {
    setActiveKeyPulse(index);
    clearTimeout(pulseTimer.current);
    pulseTimer.current = setTimeout(() => setActiveKeyPulse(null), 320);

    if (!soundEnabledRef.current) return;
    const AudioContextClass = window.AudioContext;
    if (typeof AudioContextClass !== "function") return;
    try {
      const context =
        audioContext.current?.state !== "closed" && audioContext.current
          ? audioContext.current
          : new AudioContextClass();
      audioContext.current = context;
      if (context.state === "suspended") await context.resume();
      if (context.state === "closed" || !soundEnabledRef.current) return;

      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const frequencies = [293.66, 349.23, 440, 587.33];
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(frequencies[index], context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        frequencies[index] * 0.92,
        context.currentTime + 0.12,
      );
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.13, context.currentTime + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.18);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
      };
      oscillator.start();
      oscillator.stop(context.currentTime + 0.2);
    } catch {
      // Optional sound must never interrupt navigation or input.
    }
  }

  function calculateDistance() {
    if (!("geolocation" in navigator)) {
      setDistanceStatus("Location isn’t available in this browser.");
      return;
    }
    setDistanceStatus("Finding your distance…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
        const rajkot = { latitude: 22.3, longitude: 70.783333 };
        const latitudeDelta = toRadians(rajkot.latitude - coords.latitude);
        const longitudeDelta = toRadians(rajkot.longitude - coords.longitude);
        const startLatitude = toRadians(coords.latitude);
        const endLatitude = toRadians(rajkot.latitude);
        const haversine =
          Math.sin(latitudeDelta / 2) ** 2 +
          Math.cos(startLatitude) *
            Math.cos(endLatitude) *
            Math.sin(longitudeDelta / 2) ** 2;
        const distance =
          6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
        setDistanceStatus(
          `About ${Math.round(distance).toLocaleString()} km from you`,
        );
      },
      () => setDistanceStatus("Share your location to measure the distance."),
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 },
    );
  }

  function runCommand(value: string) {
    const cmd = value.trim().toLowerCase();
    if (!cmd) return;
    setCommand("");
    if (cmd === "clear") {
      setHistory([]);
      return;
    }
    const responses: Record<string, string> = {
      help: "Available commands: help · about · projects · skills · contact · resume · github · theme · hello · whoami · clear",
      about:
        "Dwij Kansagara is a student developer in Rajkot, India. He builds web interfaces, local AI tools, and robotics projects.",
      projects: projects.map((p) => `${p.title}: ${p.description}`).join("\n\n"),
      skills: skills.join(" / "),
      contact: `${PORTFOLIO_EMAIL}\ngithub.com/DwijKansagara`,
      github: "Source repositories: https://github.com/DwijKansagara",
      resume: `Dwij Kansagara | 10th-standard student developer\nRajkot, Gujarat, India\nSkills: ${skills.join(", ")}\nProjects: ${projects.map((project) => project.title).join(", ")}\nContact: ${PORTFOLIO_EMAIL}\nSource: https://github.com/DwijKansagara`,
      theme:
        "Obsidian studio dark mode (#050506) is locked in across this build.",
      hello: "Hey! Happy you’re here. Try projects to see what I’m building.",
      whoami: "A curious visitor. You’re in good company.",
    };
    setHistory((old) => [
      ...old.slice(-19),
      {
        command: value.trim(),
        response:
          responses[cmd] ||
          `Command not found: ${value.trim()}. Type help for available commands.`,
      },
    ]);
  }

  return (
    <>
      <section id="about" className="about-chapter">
        <div className="wrap">
          <div className="section-label mono">
            <span>02 / ABOUT</span>
          </div>

          <div className="about-grid">
            <div>
              <h2>
                About{" "}
                <span className="muted-heading">Dwij Kansagara.</span>
              </h2>
              <p className="about-signature mono">
                dwij<span>↗</span>
              </p>
            </div>

            <div className="about-copy">
              <p ref={bioRef} className="scrub-bio">
                {BIO_WORDS.map((word, index) => (
                  <span key={index} className="scrub-word" data-scrub-word>
                    {word}{" "}
                  </span>
                ))}
              </p>
              <p className="about-disclaimer">
                All listed work links directly to public repositories — no
                fabricated clients or synthetic metrics.
              </p>
            </div>
          </div>
        </div>

        {/* Full-Bleed Architectural Hairline Coordinate Matrix (1px rule grid) */}
        <div id="profile-grid" className="hairline-matrix">
          <div className="matrix-grid wrap">
            <div className="matrix-cell matrix-location">
              <MapPin size={16} />
              <span className="mono">CURRENTLY IN</span>
              <strong>Rajkot, Gujarat</strong>
              <small>India · GMT+5:30</small>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                transition={SPRING_IMPULSE}
                className="distance-button"
                onClick={calculateDistance}
              >
                <LocateFixed size={14} />
                <span>{distanceStatus}</span>
              </motion.button>
            </div>

            <div className="matrix-cell matrix-pronounce">
              <span className="mono">HELLO, I’M</span>
              <strong>Dwij Kansagara</strong>
              <small>
                <Mic2 size={13} /> Say “Dwij” like “Dweej”
              </small>
            </div>

            <div className="matrix-cell matrix-identity">
              <span className="mono">PRONOUNS</span>
              <strong>He / Him</strong>
              <small>Straight · curious by default.</small>
            </div>

            <div className="matrix-cell matrix-height">
              <UserRound size={16} />
              <strong>184 cm</strong>
              <small>Still growing in code.</small>
            </div>

            <div className="matrix-cell matrix-photo">
              <DwijAvatar />
              <span className="matrix-photo-label mono">
                A HUMAN, DRAWN IN CODE
              </span>
            </div>

            <div className="matrix-cell matrix-tech">
              <span className="mono">FAVORITE TOOLS</span>
              <div className="tech-chips">
                {["React", "Python", "TypeScript", "TensorFlow", "GitHub"].map(
                  (tool) => (
                    <motion.span
                      key={tool}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.9, y: 1 }}
                      transition={SPRING_IMPULSE}
                    >
                      {tool}
                    </motion.span>
                  ),
                )}
              </div>
            </div>

            <div className="matrix-cell matrix-fact">
              <div className="key-row" aria-label="Playable D W I J sound keys">
                {["D", "W", "I", "J"].map((key, index) => (
                  <motion.button
                    key={key}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.86, y: 3 }}
                    transition={SPRING_IMPULSE}
                    className={activeKeyPulse === index ? "is-ringing" : ""}
                    onClick={() => void playKeySound(index)}
                    aria-label={`Play ${key} note`}
                  >
                    <span>{key}</span>
                    {activeKeyPulse === index && (
                      <span className="key-ripple" aria-hidden="true" />
                    )}
                  </motion.button>
                ))}
              </div>
              <strong>Build. Break. Learn. Repeat.</strong>
              <small>Tap or press D / W / I / J. Your name has a voice.</small>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                transition={SPRING_IMPULSE}
                className="sound-toggle"
                onClick={() => setSoundEnabled((enabled) => !enabled)}
                aria-pressed={!soundEnabled}
              >
                {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span>Sound {soundEnabled ? "on" : "off"}</span>
              </motion.button>
            </div>

            <div className="matrix-cell matrix-hobbies">
              <span className="mono">OFF THE SCREEN</span>
              <strong>
                Building tiny experiments, exploring AI, music, and robotics.
              </strong>
              <small>There is always another rabbit hole.</small>
            </div>

            <div className="matrix-cell matrix-dog">
              <Dog size={18} />
              <span className="mono">FUN FACT</span>
              <strong>Dog person. No dog. Street dogs still scary.</strong>
              <small>It’s complicated.</small>
            </div>

            <div className="matrix-cell matrix-mascot">
              <DwijMascot />
              <span className="mono">MEET PIXEL</span>
              <strong>A tiny curious companion.</strong>
              <small>Hover or tap for a wave.</small>
            </div>
          </div>
        </div>

        <div className="wrap portfolio-faq" aria-labelledby="faq-title">
          <h3 id="faq-title" className="faq-title">
            Frequently asked questions
          </h3>
          <div className="portfolio-faq-grid">
            {faqEntries.map((item) => (
              <article key={item.question}>
                <h4>{item.question}</h4>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="skills-chapter">
        <div className="wrap">
          <ClipReveal>
            <div className="section-label mono">
              <span>03 / CAPABILITIES</span>
            </div>
            <div className="section-heading">
              <h2>
                Tools I use
                <br />
                <span className="muted-heading">for current projects.</span>
              </h2>
            </div>
          </ClipReveal>
        </div>

        {/* Full-bleed Velocity-Skewed Kinetic Tech Marquee */}
        <div className="marquee-band" aria-hidden="true">
          <div ref={marqueeTrackRef} className="marquee-track">
            {[...skills, ...skills].map((item, idx) => (
              <span key={`${item}-${idx}`} className="marquee-item">
                <span>{item}</span>
                <span className="marquee-dot">/</span>
              </span>
            ))}
          </div>
        </div>

        <div className="wrap stack-ledger">
          {capabilityGroups.map((group) => {
            const Icon =
              capabilityIcons[group.id as keyof typeof capabilityIcons];
            return (
              <div className="stack-col" key={group.title}>
                <div className="stack-icon">
                  <Icon size={20} />
                </div>
                <span className="mono">{group.sub}</span>
                <h3>{group.title}</h3>
                <div className="stack-items">
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.9, y: 1 }}
                      transition={SPRING_IMPULSE}
                    >
                      <i aria-hidden="true" />
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="playground" className="section wrap">
        {/* #5 Genie Scroll perspective pull-in */}
        <div ref={genieRef} className="playground">
          <div className="playground-copy">
            <span className="section-label-inline mono">
              04 / TERMINAL
            </span>
            <h2>
              Portfolio terminal
              <br />
              <span className="muted-heading">Try a local command.</span>
            </h2>
            <p>
              Commands run strictly in this page with zero server execution.
            </p>
            <div className="terminal-shortcuts">
              {["about", "projects", "skills", "help", "theme"].map((cmd) => (
                <motion.button
                  key={cmd}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.9, y: 1 }}
                  transition={SPRING_IMPULSE}
                  onClick={() => runCommand(cmd)}
                >
                  <span>{cmd}</span>
                  <ArrowUpRight size={13} />
                </motion.button>
              ))}
            </div>
          </div>

          <div className="terminal-window">
            <div className="terminal-bar">
              <div className="window-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <span className="mono">dwij@portfolio: ~</span>
              <Terminal size={14} />
            </div>
            <div
              className="terminal-body"
              ref={terminalBody}
              role="log"
              aria-live="polite"
              aria-label="Terminal output"
            >
              {history.map((entry, index) => (
                <div key={index} className="terminal-entry">
                  <p>
                    <span>visitor@dwij</span> <b>~ $</b> {entry.command}
                  </p>
                  <p className="terminal-response">{entry.response}</p>
                </div>
              ))}
            </div>
            <form
              className="terminal-form"
              onSubmit={(event) => {
                event.preventDefault();
                runCommand(command);
              }}
            >
              <label htmlFor="terminal-input">~ $</label>
              <input
                id="terminal-input"
                aria-label="Terminal command"
                autoComplete="off"
                spellCheck={false}
                value={command}
                onChange={(event) => setCommand(event.target.value)}
                placeholder="Type a command…"
              />
              <button type="submit" aria-label="Run command">
                <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <section id="journey" className="journey-chapter">
        <div className="wrap journey-layout">
          <div className="journey-sticky">
            <span className="section-label-inline mono">
              05 / STORY
            </span>
            <h2>
              How I am
              <br />
              <span className="muted-heading">learning software.</span>
            </h2>
            <p className="journey-intro">
              A short record of the skills represented by the projects on this
              page.
            </p>
          </div>

          <div ref={timelineRef} className="timeline">
            <span
              ref={spineFillRef}
              className="timeline-progress"
              aria-hidden="true"
            />
            {journeySteps.map((step, index) => {
              const isLit = paused || index <= litSteps;
              return (
                <article
                  className={`timeline-step${isLit ? " is-lit" : ""}`}
                  key={step.label}
                >
                  <span className="timeline-node" aria-hidden="true" />
                  <span className="mono timeline-kicker">{step.label}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
