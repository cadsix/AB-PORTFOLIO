"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "footer";

interface BaseButtonProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

interface LinkButtonProps extends BaseButtonProps {
  href: string;
  external?: boolean;
  onClick?: never;
  type?: never;
}

interface NativeButtonProps extends BaseButtonProps {
  href?: never;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "h-12 rounded-full bg-action-primary px-5 text-[17px] font-medium leading-[1.2] tracking-[-0.02em] text-action-primary-fg hover:bg-action-primary-hover active:scale-[0.98]",
  secondary:
    "h-12 rounded-full border border-action-secondary-border bg-transparent px-4 text-[17px] font-medium leading-[1.2] tracking-[-0.02em] text-action-secondary-fg hover:bg-action-secondary-hover active:scale-[0.98]",
  footer:
    "footer-cta-surface h-[72px] min-w-[244px] rounded-[12px] px-10 text-[21px] font-medium leading-[1.2] tracking-[-0.01em] hover:opacity-95 active:scale-[0.98]",
};

export function Button({
  variant = "primary",
  children,
  className,
  href,
  external,
  onClick,
  type = "button",
}: ButtonProps) {
  const sharedClasses = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary",
    VARIANT_CLASSES[variant],
    className
  );

  if (href) {
    if (external || href.startsWith("mailto:") || href.startsWith("http")) {
      return (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={sharedClasses}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={sharedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={sharedClasses}>
      {children}
    </button>
  );
}
