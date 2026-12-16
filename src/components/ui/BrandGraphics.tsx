/**
 * Crisp token-driven vector graphics for the Hero icon slideshow and Footer CTA.
 * Zero hardcoded hex values — every fill references semantic tokens in tokens.css.
 */

export function HeroAppIcon({ index }: { index: number }) {
  if (index === 0) {
    // Olive brand leaf mark
    return (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M10 29C10 18 17 10 29 9C27 21 20 29 10 29Z"
          fill="var(--color-brand-olive-gold)"
        />
        <path
          d="M14 31C15 21 21 14 31 12C30 23 24 31 14 31Z"
          fill="var(--color-brand-olive-green)"
        />
        <path
          d="M19 31C21 25 25 20 31 18C30 25 25 30 19 31Z"
          fill="var(--color-brand-olive-teal)"
        />
      </svg>
    );
  }

  if (index === 1) {
    // FinTech geometric spark emblem
    return (
      <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect
          x="7"
          y="7"
          width="11"
          height="11"
          rx="3"
          fill="var(--color-ink-primary)"
        />
        <rect
          x="22"
          y="7"
          width="11"
          height="11"
          rx="5.5"
          fill="var(--color-brand-webflow)"
        />
        <rect
          x="7"
          y="22"
          width="11"
          height="11"
          rx="5.5"
          fill="var(--color-brand-olive-green)"
        />
        <rect
          x="22"
          y="22"
          width="11"
          height="11"
          rx="3"
          fill="var(--color-ink-primary)"
        />
      </svg>
    );
  }

  // Product design layered emblem
  return (
    <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M20 7L32 14L20 21L8 14L20 7Z"
        fill="var(--color-ink-primary)"
      />
      <path
        d="M8 20L20 27L32 20"
        stroke="var(--color-brand-figma-purple)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 26L20 33L32 26"
        stroke="var(--color-brand-olive-gold)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FooterIdeaIcon() {
  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[16px] border border-border-subtle bg-surface-subtle shadow-sm">
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <rect
          x="4"
          y="4"
          width="34"
          height="34"
          rx="9"
          fill="var(--color-footer-icon-bg)"
        />
        <rect
          x="9"
          y="10"
          width="11"
          height="14"
          rx="3"
          fill="var(--color-footer-icon-rose)"
        />
        <rect
          x="22"
          y="10"
          width="11"
          height="9"
          rx="3"
          fill="var(--color-footer-icon-amber)"
        />
        <rect
          x="22"
          y="21"
          width="11"
          height="11"
          rx="3"
          fill="var(--color-footer-icon-lavender)"
        />
        <rect
          x="9"
          y="26"
          width="11"
          height="6"
          rx="3"
          fill="var(--color-ink-quote-mark)"
        />
      </svg>
    </div>
  );
}

export function FooterPaperPlaneGraphic() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="select-none drop-shadow-sm"
    >
      <path
        d="M54 10L10 28L27 35L54 10Z"
        fill="var(--color-plane-light)"
      />
      <path
        d="M54 10L27 35L35 53L54 10Z"
        fill="var(--color-plane-mid)"
      />
      <path
        d="M27 35L35 53L32 39L54 10L27 35Z"
        fill="var(--color-plane-dark)"
      />
    </svg>
  );
}
