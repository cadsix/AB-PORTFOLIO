import type { HeroPersona } from "@/types/portfolio";

export const HERO_PERSONAS: HeroPersona[] = [
  {
    id: "everyone",
    headlineLines: ["Web & Mobile App", "Design Expert"],
    subheadline:
      "Eric here – Driven by curiosity and a love for great, high-quality, and thoughtful design. Striving to create something truly unique and meaningful.",
    secondaryCtaLabel: "For Recruiters",
  },
  {
    id: "recruiters",
    headlineLines: ["2 Years Of Web & Mobile App", "Design Experience"],
    subheadline:
      "I’m a product designer specializing in web and mobile apps for FinTech, Venture Capital, and SaaS. I craft user-focused designs that drive conversions and resonate with audiences. Currently based in Dzodze, Aflao, Tema, Accra, and Ho.",
    secondaryCtaLabel: "For Engineers",
  },
  {
    id: "engineers",
    headlineLines: ["I Design Technically Useful", "& Simple Product"],
    subheadline:
      "While I am ≠ an engineer, I am highly technical. I know my way around and can communicate my ideas fluently.",
    secondaryCtaLabel: "For Everyone",
    hasEngineerLinks: true,
  },
];

export const HERO_ENGINEER_LINKS = {
  prefix: " I can tell you how I built ",
  siteLabel: "(this.site)",
  siteHref: "/",
  middle: " from scratch & ",
  oneLabel: "(this.one)",
  oneHref: "/olive-stock-app",
  conjunction: " && ",
  tooLabel: "(this.too)",
  tooHref: "https://forgevc.framer.website/",
  suffix: ".",
} as const;

export const HERO_CTA = {
  primaryLabel: "Contact Me",
  sayHelloLabel: "SAY HELLO",
} as const;
