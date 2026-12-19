export type ProjectCategory =
  | "All"
  | "Full-Stack & 3D"
  | "AI & Agents"
  | "Robotics & Hardware"
  | "Games & Experiments";

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  featured: boolean;
  repoName?: string;
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  techStack: string[];
  overview: string;
  problem: string;
  solution: string;
  highlights: string[];
  accentColor: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack & 3D",
  "AI & Agents",
  "Robotics & Hardware",
  "Games & Experiments",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "spiny3d",
    index: "01",
    title: "Spiny3D",
    tagline:
      "Fast 2D-to-3D volumetric mesh generator with WebGL & 360° interactive preview.",
    category: "Full-Stack & 3D",
    year: "2026",
    featured: true,
    repoName: "Spiny3D",
    liveUrl: "https://spiny3d.antideploy.app",
    githubUrl: "https://github.com/DwijKansagara/Spiny3D",
    image: "/projects/spiny3d.png",
    techStack: ["React", "TypeScript", "Three.js", "WebGL", "Tailwind CSS", "Vite"],
    overview:
      "Spiny3D transforms standard 2D images into interactive 360-degree volumetric 3D meshes directly in the browser, featuring a dedicated OLED-inspired dark studio, preset GLB demos, and real-time lighting controls.",
    problem:
      "Most 2D-to-3D preview tools feel sluggish, hide controls behind paywalls, or fail to validate image payloads cleanly on the client before WebGL rendering.",
    solution:
      "Engineered a responsive React + Three.js pipeline with 15MB magic-byte buffer validation, pre-bundled GLB demo assets, smooth damped camera tweening, and accessible keyboard/screen-reader controls.",
    highlights: [
      "Real-time 360° Three.js / React Three Fiber orbital viewer with damped camera reset.",
      "Client-side magic-byte file validation and mobile camera capture support.",
      "Bundled sample GLB showcase (fox, duck, animal, toycar) for instant inspection.",
    ],
    accentColor: "#34d399",
  },
  {
    slug: "hey-clicky",
    index: "02",
    title: "Hey Clicky / Coucou",
    tagline:
      "Desktop AI voice assistants for real-time web search, browser automation & hands-free Windows control.",
    category: "AI & Agents",
    year: "2026",
    featured: true,
    repoName: "heyclicky",
    liveUrl: "https://heyclicky.antideploy.app",
    githubUrl: "https://github.com/DwijKansagara/heyclicky",
    image: "/projects/heyclicky.png",
    techStack: ["TypeScript", "Electron", "Google Gemini", "Windows Hooks", "Vite", "Tailwind CSS"],
    overview:
      "Hey Clicky (alongside Coucou) is an open-source, Gemini-powered Windows desktop companion and browser extension suite that listens via global hotkeys, executes autonomous UI/browser actions, and speaks back with 30 native Gemini voices.",
    problem:
      "Traditional desktop assistants cannot see active multi-monitor context or safely execute multi-step desktop workflows without brittle scripting.",
    solution:
      "Built a monorepo spanning Windows desktop IPC (WH_KEYBOARD_LL hotkey hook), a companion browser extension, and a 1:1 web showcase with kill-switch safety gates and Bezier-guided pointer feedback.",
    highlights: [
      "Global Ctrl+Alt voice activation with instant kill-switch and persistent permission gates.",
      "Multi-monitor coordinate resolution with Bezier-arc visual pointer guidance.",
      "15 automated acceptance gates covering voice routing, dictation safety, and Windows packaging.",
    ],
    accentColor: "#f9966c",
  },
  {
    slug: "lumina-ai",
    index: "03",
    title: "LUMINA AI",
    tagline:
      "Gesture- and voice-controlled music web app powered by Google Teachable Machine.",
    category: "AI & Agents",
    year: "2026",
    featured: true,
    repoName: "LUMINA-AI",
    liveUrl: "https://lumina.antideploy.com",
    githubUrl: "https://github.com/DwijKansagara/LUMINA-AI",
    image: "/projects/lumina.png",
    techStack: ["JavaScript", "TensorFlow.js", "Teachable Machine", "Web Audio API", "HTML5", "CSS3"],
    overview:
      "LUMINA AI runs locally loaded Teachable Machine vision and speech-command models in the browser, mapping live webcam hand gestures and spoken cues into responsive synthesized audio and visual feedback.",
    problem:
      "Cloud-based multimodal AI demos introduce noticeable latency and require sending camera/microphone streams to external servers.",
    solution:
      "Loaded TensorFlow.js image and audio models completely client-side with strict Content Security Policy headers, safe oscillator teardown, and zero external video upload.",
    highlights: [
      "100% browser-local inference using bundled Teachable Machine image & audio weights.",
      "Real-time Web Audio synthesizer with safe cleanup and zero-leak DOM updates.",
      "Achieved 100/100/96/100 across Lighthouse Performance, A11y, Best Practices & SEO.",
    ],
    accentColor: "#a78bfa",
  },
  {
    slug: "jarvis",
    index: "04",
    title: "J.A.R.V.I.S.",
    tagline:
      "Personal Python AI assistant integrating Google APIs and OpenRouter for multi-model automation.",
    category: "AI & Agents",
    year: "2026",
    featured: true,
    repoName: "JARVIS",
    liveUrl: "https://dwij-jarvis.antideploy.com",
    githubUrl: "https://github.com/DwijKansagara/JARVIS",
    image: "/projects/jarvis.png",
    techStack: ["Python", "PyQt6", "OpenRouter", "Google APIs", "JavaScript", "HTML/CSS"],
    overview:
      "J.A.R.V.I.S. pairs a modular Python desktop agent (planner, executor, task queue, memory manager) with a live browser companion web interface for voice, chat, and Windows system automation.",
    problem:
      "Single-model assistants stall on complex desktop tasks like file processing, app launching, weather/flight lookups, and structured multi-step execution.",
    solution:
      "Architected an OpenRouter multi-model router backed by modular action handlers (`browser_control`, `file_controller`, `screen_processor`) and an accessible browser companion.",
    highlights: [
      "Modular planner/executor/task-queue architecture with persistent memory manager.",
      "20+ Windows action modules spanning web search, reminders, desktop apps, and media.",
      "Accompanying web companion deployed with strict HTTP security headers.",
    ],
    accentColor: "#38bdf8",
  },
  {
    slug: "karbs",
    index: "05",
    title: "Karbs",
    tagline:
      "Windows desktop assistant uniting Codex & Gemini with desktop tools, attachments & voice.",
    category: "AI & Agents",
    year: "2026",
    featured: false,
    repoName: "Karbs",
    liveUrl: "https://karbs.antideploy.app",
    githubUrl: "https://github.com/DwijKansagara/Karbs",
    techStack: ["TypeScript", "Rust", "Tauri", "Codex", "Gemini", "Windows"],
    overview:
      "Karbs is a fast Windows-first Tauri desktop activity panel that lets users switch between Codex and Gemini, attach local files, use optional voice input, and review desktop tool actions before execution.",
    problem:
      "Developers switching between coding agents lose context across windows and lack reviewed-access guardrails for local desktop actions.",
    solution:
      "Built a lightweight Tauri/Rust + TypeScript desktop shell with Reviewed/Full access modes, automated release pipelines, and a 100-score Lighthouse web portal.",
    highlights: [
      "Dual-provider support for Codex and Gemini in one compact Windows activity panel.",
      "Reviewed-by-default tool execution with clean Windows x64 installer releases.",
      "Web landing page scoring 100 across Performance, Accessibility, Best Practices & SEO.",
    ],
    accentColor: "#9be6af",
  },
  {
    slug: "avengers-doomsday",
    index: "06",
    title: "Avengers: Doomsday",
    tagline:
      "Cinematic 3D interface study built with Next.js, Three.js, React Three Fiber & GSAP.",
    category: "Full-Stack & 3D",
    year: "2026",
    featured: false,
    repoName: "avengers-doomsday",
    liveUrl: "https://doom.antideploy.app",
    githubUrl: "https://github.com/DwijKansagara/avengers-doomsday",
    techStack: ["Next.js", "TypeScript", "Three.js", "React Three Fiber", "GSAP"],
    overview:
      "A high-craft cinematic web interface study combining WebGL shaders, 3D scene choreography, GSAP timelines, and static-exported Next.js routing.",
    problem:
      "Imperative Three.js GPU lifecycles often clash with React dev mounts and bloated runtime server requirements.",
    solution:
      "Configured static Next.js export (`output: 'export'`) with careful WebGL resource management, JSON-LD XSS escaping, and smooth multi-route transitions.",
    highlights: [
      "10 statically prerendered routes including legal, sitemap, and interactive 3D stage.",
      "Imperative WebGL/R3F scene choreography paired with GSAP timeline easing.",
      "Deployed as a zero-server static bundle at doom.antideploy.app.",
    ],
    accentColor: "#f87171",
  },
  {
    slug: "celebria",
    index: "07",
    title: "Celebria",
    tagline:
      "7-scene procedural HTML5 Canvas birthday & memory reel experience with Web Audio synthesis.",
    category: "Games & Experiments",
    year: "2026",
    featured: false,
    repoName: "celebria",
    liveUrl: "https://celebria.antideploy.app",
    githubUrl: "https://github.com/DwijKansagara/celebria",
    techStack: ["TypeScript", "HTML5 Canvas", "Web Audio API", "Vite", "CSS3"],
    overview:
      "Celebria is a zero-external-asset procedural experience featuring a two-tier fondant cake, 9 hold-to-blow taper candles, firework bursts, a blooming botanical tulip, and a 3D perspective memory carousel.",
    problem:
      "Delivering cinematic multi-scene animations, custom audio, and video memories on mobile without external sprite bloat or layout stutter.",
    solution:
      "Rendered 100% of scenes procedurally on a HiDPI devicePixelRatio-scaled canvas with synthesized Web Audio celesta/harp chords and ffmpeg-normalized upright memory clips.",
    highlights: [
      "Framerate-independent physics with cylindrical shading and pointer-reactive tulip breeze.",
      "Interactive hold-to-blow candle mechanic using keyboard or touch input.",
      "Scores 97+ Performance and 100 Accessibility/SEO on Lighthouse.",
    ],
    accentColor: "#eab05a",
  },
  {
    slug: "portfolio",
    index: "08",
    title: "Portfolio (dwij-pied.vercel.app)",
    tagline:
      "Personal engineering portfolio and motion design laboratory with Express telemetry API.",
    category: "Full-Stack & 3D",
    year: "2026",
    featured: false,
    repoName: "Portfolio",
    liveUrl: "https://dwij-pied.vercel.app",
    githubUrl: "https://github.com/DwijKansagara/Portfolio",
    image: "/projects/portfolio.png",
    techStack: ["React", "TypeScript", "Express", "PostgreSQL", "Vite", "Vitest"],
    overview:
      "Dwij's first production portfolio combining a React + Vite frontend with an Express + PostgreSQL backend serving real-time site view/reaction telemetry and dynamic SVG status badges.",
    problem:
      "Static portfolios lack cross-site telemetry, while naive counters are vulnerable to CORS spoofing and burst spam.",
    solution:
      "Implemented an origin-allowlisted Express API with per-IP/per-site rate limiting, CSP headers, parameterized PostgreSQL transactions, and automated Vitest coverage.",
    highlights: [
      "Origin-validated REST endpoints (`/api/engagement/:site`) + dynamic SVG badge generator.",
      "10/10 Vitest checks, ESLint, and Oxlint passing cleanly in CI.",
      "Automated GitHub Actions deploy pipeline to Antideploy.",
    ],
    accentColor: "#f9966c",
  },
  {
    slug: "about-me",
    index: "09",
    title: "About Me",
    tagline:
      "Editorial personal document site focused on semantic HTML, accessibility & strict CSP.",
    category: "Full-Stack & 3D",
    year: "2026",
    featured: false,
    repoName: "about-me",
    liveUrl: "https://about-me.antideploy.com",
    githubUrl: "https://github.com/DwijKansagara/about-me",
    techStack: ["HTML5", "CSS3", "JavaScript", "Schema.org JSON-LD", "SVG"],
    overview:
      "A lightweight, typography-first personal document site with interactive isometric SVG line art, structured FAQ/Breadcrumb JSON-LD, and strict Content Security Policy rules.",
    problem:
      "Heavy JavaScript frameworks are often unnecessary for fast, readable biographical documents.",
    solution:
      "Crafted a zero-dependency semantic HTML/CSS/JS site achieving 100 Performance and 100 SEO on Lighthouse.",
    highlights: [
      "Zero framework overhead with inline SVG hairline illustration and reveal transitions.",
      "Strict CSP + `strict-origin-when-cross-origin` referrer policy.",
      "Structured Schema.org FAQPage and BreadcrumbList metadata.",
    ],
    accentColor: "#b8e34f",
  },
  {
    slug: "dwijkansagara-readme",
    index: "10",
    title: "DwijKansagara Profile",
    tagline:
      "GitHub profile showcase & developer README architecture.",
    category: "Full-Stack & 3D",
    year: "2026",
    featured: false,
    repoName: "DwijKansagara",
    liveUrl: "https://dwij.antideploy.com",
    githubUrl: "https://github.com/DwijKansagara/DwijKansagara",
    techStack: ["Markdown", "SVG", "GitHub Profile", "Security Policy"],
    overview:
      "Central GitHub profile repository presenting Dwij Kansagara's active projects, hardware/AI focus areas, security disclosure policy, and live deployment links.",
    problem:
      "Visitors landing on a GitHub profile need an immediate, accurate map of live demos and technical repositories.",
    solution:
      "Curated a clean profile README paired with repository security guidelines and live links.",
    highlights: [
      "Unified index linking software, AI, and robotics repositories.",
      "Maintained alongside `SECURITY.md` across all active repos.",
    ],
    accentColor: "#a8ada4",
  },
  {
    slug: "nexus-command-center",
    index: "11",
    title: "Nexus Personal Command Center",
    tagline:
      "Multi-screen web workspace unifying quick tools, notes, timers & live status panels.",
    category: "Full-Stack & 3D",
    year: "2026",
    featured: false,
    techStack: ["React", "TypeScript", "Tailwind CSS", "LocalStorage", "Keyboard Shortcuts"],
    overview:
      "A multi-screen personal productivity command center engineered to keep daily study workflows, focus timers, quick notes, and project launchers in one keyboard-navigable web workspace.",
    problem:
      "Switching between fragmented browser tabs breaks deep focus during coding and olympiad study sessions.",
    solution:
      "Designed a unified multi-panel layout with instant view switching, persistent browser state, and minimal visual noise.",
    highlights: [
      "Multi-screen workspace architecture with zero-latency panel switching.",
      "Keyboard-first navigation and persistent local workspace state.",
    ],
    accentColor: "#60a5fa",
  },
  {
    slug: "4-dof-robotic-arm",
    index: "12",
    title: "DIY 4-DOF Robotic Arm",
    tagline:
      "NodeMCU/ESP microcontroller-driven 4-axis robotic arm with breadboard servo control.",
    category: "Robotics & Hardware",
    year: "2025",
    featured: false,
    techStack: ["NodeMCU / ESP8266", "4x Servo Motors", "Arduino IDE", "C++", "Breadboard"],
    overview:
      "A physical 4-degree-of-freedom articulated robotic arm built and exhibited at Saint Paul's School, Rajkot—combining NodeMCU PWM control with synchronized multi-servo kinematics and breadboard wiring.",
    problem:
      "Coordinating four independent hobby servos from a single microcontroller without brownouts or jitter during live demonstrations.",
    solution:
      "Isolated servo power rails on a breadboard distribution bus and calibrated smooth interpolated PWM step curves in Arduino C++.",
    highlights: [
      "4 independent axes (base rotation, shoulder, elbow, gripper) driven by NodeMCU.",
      "Demonstrated live at Saint Paul's School engineering exhibition.",
      "Smooth step interpolation to prevent mechanical gear shock.",
    ],
    accentColor: "#fbbf24",
  },
  {
    slug: "esp32-obstacle-car",
    index: "13",
    title: "ESP32 Obstacle-Avoiding Robot Car",
    tagline:
      "Autonomous rover with ultrasonic servo-mounted scanner & L298N dual H-bridge motor driver.",
    category: "Robotics & Hardware",
    year: "2025",
    featured: false,
    techStack: ["ESP32", "HC-SR04 Ultrasonic", "Servo Scanner", "L298N Driver", "Arduino C++"],
    overview:
      "An autonomous mobile robot powered by an ESP32 microcontroller that sweeps a servo-mounted HC-SR04 ultrasonic sensor to map clearance left and right before steering via an L298N motor driver.",
    problem:
      "Fixed forward-facing ultrasonic sensors get trapped in corners because the robot cannot compare left vs. right escape clearances.",
    solution:
      "Mounted the ultrasonic transducer on a sweeping micro-servo head so the ESP32 pauses, scans 180°, selects the wider path, and commands differential turns through the L298N.",
    highlights: [
      "Real-time distance thresholding with sweeping 180° servo-head obstacle scanning.",
      "Differential tank-style steering controlled via ESP32 PWM channels & L298N H-bridge.",
      "Built and exhibited as part of school hardware & robotics showcases.",
    ],
    accentColor: "#fb923c",
  },
  {
    slug: "quantum-flapper-shadow-vaults",
    index: "14",
    title: "Quantum Flapper & Shadow Vaults",
    tagline:
      "Standalone HTML5 Canvas arcade & dungeon-stealth browser games with zero dependencies.",
    category: "Games & Experiments",
    year: "2025",
    featured: false,
    techStack: ["HTML5 Canvas", "JavaScript", "Game Loop Physics", "Procedural Audio"],
    overview:
      "Two standalone browser games built from scratch on HTML5 Canvas: Quantum Flapper (physics-driven precision flight) and Shadow Vaults (grid/stealth exploration with dynamic lighting cones).",
    problem:
      "Exploring game-loop architecture, AABB collision detection, and responsive 60fps canvas rendering without relying on external engines.",
    solution:
      "Wrote delta-time game loops, particle emitters, and keyboard/touch controls in pure JavaScript and HTML5 Canvas.",
    highlights: [
      "Zero-dependency 60fps requestAnimationFrame physics & collision systems.",
      "Responsive desktop keyboard and mobile tap controls.",
    ],
    accentColor: "#c084fc",
  },
  {
    slug: "kings-cup-clash",
    index: "15",
    title: "Kings' Cup Clash",
    tagline:
      "Team-based 3D arena defense game created for IIT Madras School Connect (Game Tech Explorers).",
    category: "Games & Experiments",
    year: "2026",
    featured: false,
    techStack: ["Struckd", "Game Design", "Level Architecture", "Playtesting", "Balancing"],
    overview:
      "Final playable capstone game for the 8-week IIT Madras School Connect certification course 'Understanding Humans, Machines, and Play'—featuring team-based arena defense mechanics and iterative playtest balancing.",
    problem:
      "Designing clear player affordances, balanced unit/spawn pacing, and engaging team objectives inside a tight 8-week course schedule.",
    solution:
      "Applied human-computer play theory to structure lane sightlines, progressive wave difficulty, and reward loops on Struckd.",
    highlights: [
      "Capstone project for IIT Madras School Connect — Game Tech Explorers (June 2026).",
      "Iterative arena balancing and player-feedback refinement.",
    ],
    accentColor: "#f472b6",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): ProjectItem[] {
  return PROJECTS.filter((p) => p.featured);
}
