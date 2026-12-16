import type { StackToolId } from "@/types/portfolio";

interface StackIconProps {
  tool: StackToolId;
}

export function StackIcon({ tool }: StackIconProps) {
  switch (tool) {
    case "figma":
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M12.5 26C14.7091 26 16.5 24.2091 16.5 22V18H12.5C10.2909 18 8.5 19.7909 8.5 22C8.5 24.2091 10.2909 26 12.5 26Z"
            fill="var(--color-brand-figma-green)"
          />
          <path
            d="M8.5 14C8.5 11.7909 10.2909 10 12.5 10H16.5V18H12.5C10.2909 18 8.5 16.2091 8.5 14Z"
            fill="var(--color-brand-figma-purple)"
          />
          <path
            d="M8.5 6C8.5 3.79086 10.2909 2 12.5 2H16.5V10H12.5C10.2909 10 8.5 8.20914 8.5 6Z"
            fill="var(--color-brand-figma-red)"
          />
          <path
            d="M16.5 2H20.5C22.7091 2 24.5 3.79086 24.5 6C24.5 8.20914 22.7091 10 20.5 10H16.5V2Z"
            fill="var(--color-brand-figma-peach)"
          />
          <path
            d="M24.5 14C24.5 16.2091 22.7091 18 20.5 18C18.2909 18 16.5 16.2091 16.5 14C16.5 11.7909 18.2909 10 20.5 10C22.7091 10 24.5 11.7909 24.5 14Z"
            fill="var(--color-brand-figma-blue)"
          />
        </svg>
      );

    case "framer":
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="var(--color-ink-strong)" />
          <path
            d="M10 8H22V14H16L10 8ZM10 14H16L22 20H10V14ZM10 20H16V26L10 20Z"
            fill="var(--color-ink-inverse)"
          />
        </svg>
      );

    case "webflow":
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="var(--color-brand-webflow)" />
          <path
            d="M24.5 10.5L20.6 22H16.9L18.5 16.7H18.4C17.1 19 15.1 20.7 12.1 22V18.3C12.1 18.3 14.3 17 15.6 14.7H11.6V10.5H15.8V14.1H15.9L17.6 10.5H20.8V14.1H20.9L22.6 10.5H24.5Z"
            fill="var(--color-ink-inverse)"
          />
        </svg>
      );

    case "notion":
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="26"
            height="26"
            rx="5"
            stroke="var(--color-ink-strong)"
            strokeWidth="2.2"
          />
          <path
            d="M11 22V10.5L13.5 10.5L19.5 18.5V10.5H21.5V22H19.1L13 13.8V22H11Z"
            fill="var(--color-ink-strong)"
          />
        </svg>
      );

    case "jira":
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M25.6 15.1L16.9 6.4L16 5.5L9.4 12.1L6.4 15.1C5.9 15.6 5.9 16.4 6.4 16.9L12.5 23L16 26.5L22.6 19.9L22.7 19.8L25.6 16.9C26.1 16.4 26.1 15.6 25.6 15.1ZM16 19.1L12.9 16L16 12.9L19.1 16L16 19.1Z"
            fill="var(--color-brand-jira-light)"
          />
          <path
            d="M16 12.9C13.9 10.8 13.9 7.5 16 5.5L9.4 12.1L12.9 15.6L16 12.9Z"
            fill="var(--color-brand-jira-dark)"
          />
          <path
            d="M19.1 16L16 19.1C18.1 21.2 18.1 24.5 16 26.5L22.6 19.9L19.1 16Z"
            fill="var(--color-brand-jira-dark)"
          />
        </svg>
      );

    case "slack":
      return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="6" y="13.5" width="7.5" height="3" rx="1.5" fill="var(--color-brand-slack-blue)" />
          <circle cx="12" cy="10" r="1.5" fill="var(--color-brand-slack-blue)" />
          <rect x="15.5" y="6" width="3" height="7.5" rx="1.5" fill="var(--color-brand-slack-green)" />
          <circle cx="22" cy="12" r="1.5" fill="var(--color-brand-slack-green)" />
          <rect x="18.5" y="15.5" width="7.5" height="3" rx="1.5" fill="var(--color-brand-slack-yellow)" />
          <circle cx="20" cy="22" r="1.5" fill="var(--color-brand-slack-yellow)" />
          <rect x="13.5" y="18.5" width="3" height="7.5" rx="1.5" fill="var(--color-brand-slack-red)" />
          <circle cx="10" cy="20" r="1.5" fill="var(--color-brand-slack-red)" />
        </svg>
      );
  }
}
