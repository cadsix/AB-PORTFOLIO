"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/cn";
import { SMOOTH_EASE } from "@/lib/motion";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-5 z-50 w-full px-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="nav-glass-pill mx-auto flex h-[69px] w-full max-w-[848px] items-center justify-between rounded-full pl-3 pr-5 sm:pr-7"
      >
        {/* Left: Avatar + Home */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary"
        >
          <span className="relative h-[45px] w-[45px] shrink-0 overflow-hidden rounded-full bg-ink-strong">
            <Image
              src={SITE_CONFIG.avatarSrc}
              alt={SITE_CONFIG.avatarAlt}
              fill
              sizes="45px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              priority
            />
          </span>
          <span
            className={cn(
              "text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200",
              pathname === "/"
                ? "text-ink-muted group-hover:text-ink-primary"
                : "text-ink-primary group-hover:text-ink-muted"
            )}
          >
            Home
          </span>
        </Link>

        {/* Right: Desktop Links */}
        <ul className="hidden items-center gap-6 sm:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = !item.external && pathname === item.href;

            return (
              <li key={item.label}>
                {item.external ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-[15px] font-medium tracking-[-0.01em] text-ink-primary transition-colors duration-200 hover:text-ink-muted"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200",
                      isActive
                        ? "text-ink-muted"
                        : "text-ink-primary hover:text-ink-muted"
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-primary transition-colors hover:bg-surface-elevated/60 sm:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: SMOOTH_EASE }}
            className="nav-glass-pill mx-auto mt-2.5 max-w-[848px] rounded-[24px] p-4 sm:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-2.5 text-[16px] font-medium text-ink-primary transition-colors hover:bg-surface-elevated/70"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-2.5 text-[16px] font-medium text-ink-primary transition-colors hover:bg-surface-elevated/70"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
