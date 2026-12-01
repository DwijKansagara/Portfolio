export interface ProjectEntry {
  number: string;
  title: string;
  category: string;
  telemetry: string;
  description: string;
  tags: string[];
  link: string;
  visual: "karbs" | "lumina" | "jarvis" | "avengers";
  group: "ai" | "web";
}

export interface CapabilityGroup {
  id: string;
  sub: string;
  title: string;
  items: string[];
}

export interface JourneyStep {
  label: string;
  title: string;
  text: string;
  current?: boolean;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const PORTFOLIO_EMAIL = "work.dwijkansagara@gmail.com";

export const SOCIAL_LINKS = {
  github: "https://github.com/DwijKansagara",
  instagram: "https://www.instagram.com/dwij.kansagara/",
} as const;

export const projects: ProjectEntry[] = [
  {
    number: "01",
    title: "KARBS",
    category: "AI • WINDOWS • DESKTOP TOOLS",
    telemetry: "CODEX × GEMINI",
    description:
      "A Windows desktop assistant connecting Codex and Gemini, with reviewed desktop tools, attachments and optional voice. Adapted from MIT-licensed Coucou source with independent branding.",
    tags: ["Rust", "TypeScript", "Desktop"],
    link: "https://github.com/DwijKansagara/Karbs",
    visual: "karbs",
    group: "ai",
  },
  {
    number: "02",
    title: "LUMINA AI",
    category: "WEB • AUDIO • INTERACTION",
    telemetry: "SOUND × GESTURE",
    description:
      "A browser-based music interaction prototype using JavaScript, audio and bundled model assets.",
    tags: ["JavaScript", "Audio", "Prototype"],
    link: "https://github.com/DwijKansagara/LUMINA-AI",
    visual: "lumina",
    group: "ai",
  },
  {
    number: "03",
    title: "J.A.R.V.I.S.",
    category: "AI • PYTHON • AUTOMATION",
    telemetry: "VOICE × INTELLIGENCE",
    description:
      "A voice and desktop assistant adapted from MARK XXXIX-OR by FatihMakes, with attribution and licence notes preserved in the repository.",
    tags: ["Python", "Voice", "Automation"],
    link: "https://github.com/DwijKansagara/JARVIS",
    visual: "jarvis",
    group: "ai",
  },
  {
    number: "04",
    title: "CINEMATIC FAN INTERFACE",
    category: "WEB • UI • INTERFACE STUDY",
    telemetry: "STORY × INTERACTION",
    description:
      "An independent interface study exploring cinematic title treatments and motion. It is not affiliated with or endorsed by any film studio.",
    tags: ["Web", "UI", "Motion"],
    link: "https://github.com/DwijKansagara/avengers-doomsday",
    visual: "avengers",
    group: "web",
  },
];

export const skills = [
  "Python",
  "JavaScript",
  "TypeScript",
  "React",
  "AI / Machine Learning",
  "TensorFlow",
  "GitHub",
  "UI / UX",
  "Robotics",
];

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: "frontend",
    sub: "FRONTEND & INTERACTION",
    title: "Build the experience",
    items: ["JavaScript", "TypeScript", "React", "UI / UX"],
  },
  {
    id: "ai",
    sub: "AI & EXPERIMENTATION",
    title: "Explore intelligence",
    items: ["Python", "AI / Machine Learning", "TensorFlow"],
  },
  {
    id: "systems",
    sub: "TOOLS & PHYSICAL COMPUTING",
    title: "Connect the pieces",
    items: ["GitHub", "Robotics"],
  },
];

export const journeySteps: JourneyStep[] = [
  {
    label: "01 / THE FOUNDATION",
    title: "Learning to speak in code.",
    text: "Programming fundamentals, small experiments, and the satisfaction of making something work.",
  },
  {
    label: "02 / THE EXPLORATION",
    title: "Making things respond.",
    text: "Bringing interfaces, music, and voice together through projects like LUMINA AI and J.A.R.V.I.S.",
  },
  {
    label: "03 / RIGHT NOW",
    title: "Following the next question.",
    text: "Deepening my understanding of AI and machine learning, polishing web experiences, and exploring robotics.",
    current: true,
  },
];

export const faqEntries: FaqEntry[] = [
  {
    question: "Who is Dwij Kansagara?",
    answer:
      "Dwij is a 10th-standard student developer in Rajkot, Gujarat who builds web interfaces, browser machine-learning experiments, voice tools, and robotics projects.",
  },
  {
    question: "Can I view the source code?",
    answer:
      "Yes. Every selected project links directly to a public GitHub repository with source code and documentation.",
  },
  {
    question: "How can I contact Dwij?",
    answer:
      "Use the email action in the contact section or visit Dwij Kansagara's public GitHub profile.",
  },
];
