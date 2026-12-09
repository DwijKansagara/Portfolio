export interface EducationEntry {
  period: string;
  institution: string;
  program: string;
  location: string;
  status: string;
  highlights: string[];
}

export const EDUCATION: EducationEntry[] = [
  {
    period: "CURRENT",
    institution: "Saint Paul's School",
    program: "Class X — ICSE Board",
    location: "Rajkot, Gujarat, India",
    status: "In Progress",
    highlights: [
      "Represented school in CISCE North-West Chess Tournament.",
      "Built and exhibited DIY 4-DOF Robotic Arm and ESP32 Obstacle-Avoiding Robot Car.",
      "Led Team Protean for the Grade X Video Advertising Competition (Sweep the Stereotype).",
    ],
  },
  {
    period: "JUN 2026",
    institution: "IIT Madras School Connect",
    program: "Game Tech Explorers — Understanding Humans, Machines, and Play",
    location: "Remote Certification (8 Weeks)",
    status: "Certified",
    highlights: [
      "Completed 8-week structured curriculum on interactive systems and game mechanics.",
      "Designed, balanced, and shipped Kings' Cup Clash as the final playable capstone.",
    ],
  },
];

export const CERTIFICATIONS_AND_PROGRAMS = [
  {
    year: "2026",
    title: "Game Tech Explorers",
    issuer: "IIT Madras School Connect",
    detail: "8-week certification in Understanding Humans, Machines, and Play.",
  },
  {
    year: "2026–2027",
    title: "Junior Makeathon (JMT 2027)",
    issuer: "IIT Madras & Creya Learning",
    detail: "Immersion & Ideation phase builder.",
  },
  {
    year: "2026",
    title: "RFGYC26 Health Emergencies Robotics",
    issuer: "Senior Category",
    detail: "5-page preliminary engineering design document.",
  },
  {
    year: "2026",
    title: "IOQM 2026",
    issuer: "MTAI",
    detail: "Indian Olympiad Qualifier in Mathematics participant.",
  },
];
