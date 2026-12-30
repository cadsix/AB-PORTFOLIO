import { SOCIAL_LINKS } from "@/data/site";
import { cn } from "@/lib/cn";

interface SocialLinksProps {
  label?: string;
  align?: "center" | "left";
  className?: string;
}

function LinkedInIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="10.5"
        stroke="currentColor"
        strokeWidth="1.25"
        opacity="0.4"
      />
      <path
        d="M8.6 10.4V16M8.6 7.8V7.85M11.6 16V12.8C11.6 11.4 12.6 10.4 13.9 10.4C15.1 10.4 15.8 11.2 15.8 12.6V16M11.6 10.4V16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function SocialLinks({
  label = "SAY HELLO",
  align = "center",
  className,
}: SocialLinksProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-5 text-ink-primary",
        align === "center" ? "justify-center" : "justify-start",
        className
      )}
    >
      <span className="text-[13px] font-normal uppercase tracking-[-0.01em] text-ink-primary sm:text-[14px]">
        {label}
      </span>
      <div className="flex items-center gap-3.5">
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-primary transition-transform duration-200 hover:-translate-y-0.5 hover:text-ink-strong"
          >
            {item.id === "linkedin" ? <LinkedInIcon /> : <XIcon />}
          </a>
        ))}
      </div>
    </div>
  );
}
