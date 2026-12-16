import type { NavItem, SocialLink } from "@/types/portfolio";

export const SITE_CONFIG = {
  name: "Eric Amenyitor",
  title: "Eric Amenyitor | Product Designer | Web Developer",
  description:
    "Eric here – Driven by curiosity and a love for great, high-quality, and thoughtful design. Striving to create something truly unique and meaningful.",
  avatarSrc: "/images/avatar/eric-avatar.jpg",
  avatarAlt: "Eric Amenyitor profile avatar",
  email: "amenyitoreric1111@gmail.com",
  emailHref: "mailto:amenyitoreric1111@gmail.com",
  cvHref:
    "https://docs.google.com/document/d/1UKovLviOsYOcy3R3mzYDpuiNb9keo2ygue_DtGtQFzo/edit?usp=sharing",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Project", href: "/#portfolio" },
  { label: "About", href: "/about-me" },
  { label: "Contact", href: SITE_CONFIG.emailHref, external: true },
  { label: "CV", href: SITE_CONFIG.cvHref, external: true },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/eric-amenyitor",
  },
  {
    id: "x",
    label: "X (Twitter)",
    href: "https://x.com",
  },
];

export const FOOTER_CONTENT = {
  headingLine1: "Got an idea?",
  headingLine2: "Share with me",
  description:
    "Ready for a design adventure, or need product design advice? Ping me for fun collaboration",
  ctaLabel: "Drop a message",
  ctaHref: SITE_CONFIG.emailHref,
  sayHelloLabel: "SAY HELLO",
} as const;
