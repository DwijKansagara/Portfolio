export interface MilestoneItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  outcome: string;
  description: string;
  tags: string[];
}

export const MILESTONES: MilestoneItem[] = [
  {
    id: "iit-madras-game-tech",
    period: "JUN 2026",
    title: "IIT Madras School Connect — Game Tech Explorers",
    organization: "IIT Madras (Certification)",
    outcome: "Completed 8-week course & shipped Kings' Cup Clash",
    description:
      "Completed the 8-week IIT Madras School Connect program 'Understanding Humans, Machines, and Play', designing and shipping the team-based arena defense game Kings' Cup Clash as the final capstone.",
    tags: ["Certification", "Game Design", "Capstone"],
  },
  {
    id: "junior-makeathon-2027",
    period: "2026 — 2027",
    title: "Junior Makeathon (JMT 2027)",
    organization: "IIT Madras & Creya Learning",
    outcome: "Immersion & Ideation phase engineering documentation",
    description:
      "Participating builder preparing structured Immersion and Ideation phase engineering documentation, problem framing, and prototype feasibility studies.",
    tags: ["Makeathon", "Prototyping", "Engineering Docs"],
  },
  {
    id: "rfgyc26-robotics",
    period: "2026",
    title: "RFGYC26 Health Emergencies Robotics Competition",
    organization: "Senior Category",
    outcome: "Authored 5-page preliminary engineering design doc",
    description:
      "Authored a comprehensive 5-page preliminary engineering design document addressing autonomous emergency-response robotics architecture, sensor fusion, and deployment constraints.",
    tags: ["Robotics", "Senior Category", "System Design"],
  },
  {
    id: "ioqm-2026",
    period: "2026",
    title: "IOQM 2026 — Indian Olympiad Qualifier in Mathematics",
    organization: "MTAI (Mathematics Teachers' Association of India)",
    outcome: "Enrolled & competed in national qualifier",
    description:
      "Enrolled and competed in the national Indian Olympiad Qualifier in Mathematics, sharpening problem-solving across combinatorics, number theory, and geometry.",
    tags: ["Mathematics", "Olympiad", "National"],
  },
  {
    id: "cisce-chess",
    period: "REGIONAL",
    title: "CISCE North-West Chess Tournament",
    organization: "CISCE Inter-School Athletics & Games",
    outcome: "Represented school in regional competitive chess",
    description:
      "Represented Saint Paul's School in the regional CISCE North-West Chess Tournament, applying structured tactical calculation under tournament time controls.",
    tags: ["Chess", "Regional", "Strategy"],
  },
  {
    id: "iit-delhi-competitions",
    period: "NATIONAL",
    title: "IIT Delhi Student Competitions",
    organization: "IIT Delhi",
    outcome: "Competed in national technical & innovation challenges",
    description:
      "Participated in national-level student technical and innovation challenges hosted by IIT Delhi, pitching software and hardware problem-solving concepts.",
    tags: ["Innovation", "National", "Technical"],
  },
  {
    id: "school-engineering-exhibitions",
    period: "2025 — 2026",
    title: "School Engineering Projects & Exhibitions",
    organization: "Saint Paul's School, Rajkot",
    outcome: "4-DOF Robotic Arm, ESP32 Car & Team Protean Lead",
    description:
      "Built and exhibited the DIY 4-DOF Robotic Arm (NodeMCU + 4 servos) and ESP32 Obstacle-Avoiding Robot Car, and led Team Protean's Grade X Video Advertising Competition entry (Sweep the Stereotype).",
    tags: ["Hardware", "Exhibition", "Leadership"],
  },
];
