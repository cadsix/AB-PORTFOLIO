import type { ProjectItem } from "@/types/portfolio";

export const FEATURED_PROJECTS_HEADER = {
  eyebrow: "Featured Projects",
  headingLine1: "Delivering Tangible Results",
  headingLine2: "That Propel Success",
} as const;

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "olive-stock-trading-app",
    title: "Olive Stock Trading App",
    year: "2025",
    caption: "Olive Stock trading Mobile App (Personal Project).",
    headline:
      "Designing stock brokerage platform that empower Africans with borderless investment opportunities.",
    imageSrc: "/images/projects/olive-stock-app.jpg",
    imageAlt:
      "Olive Stock Trading Mobile App displayed on an angled iPhone over coral-pink and electric-blue 3D arches",
    href: "/olive-stock-app",
    metrics: [
      {
        value: "47% Increase in First-Time Investors",
        description: "More Africans investing for the first time.",
      },
      {
        value: "15% Lower Cognitive Friction",
        description: "Improved speed and reliability of trades.",
      },
    ],
  },
  {
    id: "olive-insurance-website",
    title: "Olive Insurance Website",
    year: "2025",
    caption: "Olive Insurance Website for Desktop, Tablet & Mobile.",
    headline:
      "Digitizing range of Olive's Comprehensive insurance you can trust.",
    imageSrc: "/images/projects/olive-insurance.jpg",
    imageAlt:
      "Olive Insurance Website displayed on a dark MacBook Pro on a matte charcoal studio surface",
    metrics: [
      {
        value: "100% Clarity",
        description: "Instantly communicates what Olive Insurance offers.",
      },
      {
        value: "40% Faster Claims Processing",
        description: "Improved user trust and satisfaction.",
      },
    ],
  },
  {
    id: "somatic-coach-website",
    title: "Somatic Coach Website",
    year: "2024",
    caption: "Jura Leo Website for Desktop, Tablet & Mobile.",
    headline:
      "Boosting Retention Rate for Somatic Coach Website Through Redesign of Jura Leo Website.",
    imageSrc: "/images/projects/somatic-coach.jpg",
    imageAlt:
      "Jura Leo Somatic Coach Website displayed on a tilted dark MacBook floating over light beams",
    metrics: [
      {
        value: "82% Customer-focused",
        description:
          "Noticeable improvements in leads and maintaining healthy customers.",
      },
      {
        value: "56% Impact-driven",
        description: "Clients demonstrated greater confidence in Jura Leo.",
      },
    ],
  },
];
