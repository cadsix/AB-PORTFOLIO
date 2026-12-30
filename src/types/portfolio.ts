export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SocialLink {
  id: "linkedin" | "x";
  label: string;
  href: string;
}

export interface HeroPersona {
  id: "everyone" | "recruiters" | "engineers";
  headlineLines: [string, string];
  subheadline: string;
  secondaryCtaLabel: string;
  hasEngineerLinks?: boolean;
}

export interface ProjectMetric {
  value: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  caption: string;
  headline: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
  metrics: [ProjectMetric, ProjectMetric];
}

export type StackToolId =
  | "figma"
  | "notion"
  | "framer"
  | "jira"
  | "webflow"
  | "slack";

export interface StackItem {
  id: StackToolId;
  name: string;
  category: string;
  href: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatarSrc: string;
}

export interface AboutPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface QuickFact {
  label: string;
  value: string;
  showAvailabilityDot?: boolean;
}

export interface WorkExperienceItem {
  id: string;
  period: string;
  projectTitle: string;
  location: string;
  role: string;
  summary: string;
}

export interface CaseStudyMeta {
  role: string[];
  deliverables: string[];
  collaborators: string[];
  year: string;
}

export type CaseStudyBlock =
  | {
      type: "prose";
      id: string;
      heading?: string;
      paragraphs: string[];
      emphasisLine?: string;
      showStoreBadges?: boolean;
      subBlocks?: { heading: string; body: string }[];
    }
  | {
      type: "bullets";
      id: string;
      heading: string;
      items: string[];
    }
  | {
      type: "showcase";
      id: string;
      imageSrc: string;
      imageAlt: string;
      captionLabel: string;
    }
  | {
      type: "research-diagram";
      id: string;
    }
  | {
      type: "process-card";
      id: string;
    }
  | {
      type: "next-project-badge";
      id: string;
      label: string;
    };

export interface CaseStudy {
  slug: string;
  projectLabel: string;
  year: string;
  headlineLines: string[];
  heroImageSrc: string;
  heroImageAlt: string;
  scopeTags: string[];
  meta: CaseStudyMeta;
  blocks: CaseStudyBlock[];
}
