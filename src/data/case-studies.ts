import type { CaseStudy } from "@/types/portfolio";

export const OLIVE_STOCK_CASE_STUDY: CaseStudy = {
  slug: "olive-stock-app",
  projectLabel: "Olive Stock App",
  year: "2025",
  headlineLines: [
    "Crafting An Innovative",
    "All in One Financial",
    "Experience",
  ],
  heroImageSrc: "/images/projects/olive-stock-app.jpg",
  heroImageAlt:
    "Olive Stock Trading Mobile App displayed on an angled iPhone over coral-pink and electric-blue 3D arches",
  scopeTags: [
    "Website",
    "Web App",
    "Mobile App",
    "Design System",
    "Admin Dashboard",
    "Product Workshop",
  ],
  meta: {
    role: ["Product Designer", "UX Researcher", "Design Systems"],
    deliverables: [
      "Mobile App UI/UX",
      "Component Library",
      "Interactive Prototypes",
      "User Testing Report",
    ],
    collaborators: ["Personal Project", "Peer UX Reviewers"],
    year: "2025",
  },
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
  sections: [
    {
      id: "problem",
      eyebrow: "Overview",
      heading: "What was the problem?",
      paragraphs: [
        "Across Africa, millions of aspiring investors face steep barriers to participating in global equity markets. Existing brokerage apps often feel overwhelming, packed with dense financial jargon, cluttered charts, and opaque fee structures that discourage first-time investors.",
        "Olive Stock App was envisioned to bridge that gap — delivering a trustworthy, borderless stock brokerage experience where anyone can research, learn, and invest with confidence in just a few taps.",
      ],
    },
    {
      id: "strategy",
      eyebrow: "Strategy",
      heading: "The What, The Why & The How",
      paragraphs: [
        "To build a financial product that genuinely welcomes newcomers without alienating active traders, every screen was structured around progressive disclosure and clear visual hierarchy.",
      ],
      highlights: [
        {
          title: "The What",
          body: "An all-in-one mobile stock trading platform tailored for African retail investors seeking seamless access to global and regional equities.",
        },
        {
          title: "The Why",
          body: "Financial literacy and investment access should never be gated behind intimidating interfaces. Clarity builds trust, and trust drives long-term wealth creation.",
        },
        {
          title: "The How",
          body: "Grounded in user interviews, iterative prototyping, and a minimal tokenized design system that reduces cognitive load across onboarding, discovery, and trade execution.",
        },
      ],
    },
    {
      id: "naming",
      eyebrow: "Brand Identity",
      heading: "The Meaning Behind Olive",
      paragraphs: [
        "The name Olive was chosen intentionally to embody the emotional reassurance people look for when trusting a platform with their hard-earned money.",
      ],
      highlights: [
        {
          title: 'Why "Peace"?',
          body: "Investing shouldn't feel stressful. Clean spacing, calm typography, and transparent confirmations bring peace of mind to every transaction.",
        },
        {
          title: 'Why "Wisdom & Victory"?',
          body: "Built-in learning modules empower users with bite-sized financial insights so every trade is an informed decision.",
        },
        {
          title: 'Why "Prosperity & Fertility"?',
          body: "The olive branch symbolizes steady, sustainable growth — mirroring the long-term compounding mindset the app encourages.",
        },
      ],
    },
    {
      id: "design-system",
      eyebrow: "Execution",
      heading: "Implementing a Minimal Design System",
      paragraphs: [
        "Complex financial flows demand absolute consistency. By establishing a restrained typography scale (Manrope), crisp neutral surfaces, and unmistakable semantic states for gains, losses, and primary trade actions, we cut visual noise while accelerating screen iteration.",
        "Usability testing sessions validated that grouping portfolio overview, live stock detail charts, notifications, customer help, and stock purchasing into a unified navigation model reduced task completion time and lowered cognitive friction by 15%.",
      ],
    },
  ],
};
