import type { StackItem } from "@/types/portfolio";

export const STACK_HEADER = {
  heading: "My Stack",
  subtitle:
    "Commitment to staying updated with the latest design trends and techniques.",
} as const;

export const STACK_ITEMS: StackItem[] = [
  {
    id: "figma",
    name: "Figma",
    category: "Interface Design Tool",
    href: "https://www.figma.com",
  },
  {
    id: "notion",
    name: "Notion",
    category: "Productivity Tool",
    href: "https://www.notion.so",
  },
  {
    id: "framer",
    name: "Framer",
    category: "Interface Design Tool",
    href: "https://www.framer.com",
  },
  {
    id: "jira",
    name: "Jira",
    category: "Interface Design Tool",
    href: "https://www.atlassian.com/software/jira",
  },
  {
    id: "webflow",
    name: "Webflow",
    category: "Interface Design Tool",
    href: "https://webflow.com",
  },
  {
    id: "slack",
    name: "Slack",
    category: "Productivity Tool",
    href: "https://slack.com",
  },
];
