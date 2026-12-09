export interface SkillCategory {
  index: string;
  title: string;
  items: string[];
  summary: string;
}

export interface StrengthMetric {
  label: string;
  percentage: number;
  detail: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: "01",
    title: "Frontend & Interactive Web",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "WebGL",
      "HTML5 Canvas",
    ],
    summary: "App Router architectures, physics-driven UI motion, Three.js scenes, and 100-Lighthouse static builds.",
  },
  {
    index: "02",
    title: "AI, ML & Voice Agents",
    items: [
      "Python",
      "Google Gemini APIs",
      "OpenRouter",
      "Google Teachable Machine",
      "MCP Servers",
      "NumPy",
      "SciPy",
    ],
    summary: "Autonomous Windows voice companions, browser-local TensorFlow.js models, and multi-model tool routing.",
  },
  {
    index: "03",
    title: "Robotics & Embedded Systems",
    items: [
      "ESP32",
      "NodeMCU",
      "Arduino IDE",
      "L298N Motor Drivers",
      "Servo Motors",
      "Ultrasonic Sensors",
      "Tinkercad 3D",
    ],
    summary: "Breadboard prototyping, multi-servo kinematics, ultrasonic obstacle scanning, and hardware-software integration.",
  },
  {
    index: "04",
    title: "Tooling & Deployment",
    items: [
      "Git",
      "GitHub",
      "Antideploy",
      "VS Code",
      "Lighthouse / Performance Auditing",
      "Windows Automation",
    ],
    summary: "CI checks, secret scanning, security header hardening, cross-repo deployment, and desktop IPC hooks.",
  },
];

export const STRONGEST_AREAS: StrengthMetric[] = [
  {
    label: "Frontend, Motion & Interactive 3D Web",
    percentage: 94,
    detail: "Next.js, React, TypeScript, Framer Motion, Three.js & Canvas",
  },
  {
    label: "AI Voice Agents & Multi-Model Automation",
    percentage: 90,
    detail: "Gemini APIs, OpenRouter, Python agents & Teachable Machine",
  },
  {
    label: "Deployment, Security & Performance Engineering",
    percentage: 88,
    detail: "Lighthouse auditing, CSP/CORS hardening, GitHub & Antideploy",
  },
  {
    label: "Embedded Robotics & Hardware Prototyping",
    percentage: 84,
    detail: "ESP32, NodeMCU, servo kinematics & ultrasonic navigation",
  },
];
