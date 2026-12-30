"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  HERO_CTA,
  HERO_ENGINEER_LINKS,
  HERO_PERSONAS,
} from "@/data/hero";
import { SITE_CONFIG } from "@/data/site";
import {
  HERO_ICON_SPRING,
  PERSONA_SWAP_VARIANTS,
  SMOOTH_EASE,
} from "@/lib/motion";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import {
  HeroAppIcon,
  HeroEngineerBricksIcon,
} from "@/components/ui/BrandGraphics";

const ICON_COUNT = 3;
const ICON_INTERVAL_MS = 1500;

export function HeroSection() {
  const [personaIndex, setPersonaIndex] = useState(0);
  const [iconIndex, setIconIndex] = useState(0);
  const [iconPaused, setIconPaused] = useState(false);

  const activePersona = HERO_PERSONAS[personaIndex];

  useEffect(() => {
    if (iconPaused) return;
    const timer = window.setInterval(() => {
      setIconIndex((prev) => (prev + 1) % ICON_COUNT);
    }, ICON_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [iconPaused]);

  const handleCyclePersona = () => {
    setPersonaIndex((prev) => (prev + 1) % HERO_PERSONAS.length);
  };

  return (
    <section className="pb-20 pt-20 sm:pb-28 sm:pt-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: SMOOTH_EASE }}
          className="flex flex-col items-center text-center"
        >
          {/* Top Icon: Auto-playing carousel (State 1), Olive Badge (State 2), Stacked Bricks (State 3) */}
          <motion.button
            type="button"
            onClick={() => setIconIndex((prev) => (prev + 1) % ICON_COUNT)}
            onMouseEnter={() => setIconPaused(true)}
            onMouseLeave={() => setIconPaused(false)}
            whileTap={{ scale: 0.9 }}
            aria-label="Cycle featured app icon"
            className={cn(
              "relative mb-7 flex cursor-pointer items-center justify-center overflow-hidden transition-all duration-300",
              activePersona.id === "recruiters"
                ? "h-14 w-14 rounded-[16px] bg-surface-card"
                : "h-12 w-12 bg-transparent"
            )}
          >
            <AnimatePresence mode="wait">
              {activePersona.id === "everyone" && (
                <motion.span
                  key={`carousel-${iconIndex}`}
                  initial={{ opacity: 0, y: 18, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -18, scale: 0.85 }}
                  transition={HERO_ICON_SPRING}
                  className="flex items-center justify-center"
                >
                  <HeroAppIcon index={iconIndex} />
                </motion.span>
              )}
              {activePersona.id === "recruiters" && (
                <motion.span
                  key="recruiters-icon"
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={HERO_ICON_SPRING}
                  className="flex items-center justify-center"
                >
                  <HeroAppIcon index={0} />
                </motion.span>
              )}
              {activePersona.id === "engineers" && (
                <motion.span
                  key="engineers-icon"
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={HERO_ICON_SPRING}
                  className="flex items-center justify-center"
                >
                  <HeroEngineerBricksIcon />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* 3-State Persona Headline & Subheadline */}
          <div className="min-h-[210px] sm:min-h-[235px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePersona.id}
                variants={PERSONA_SWAP_VARIANTS}
                initial="initial"
                animate="animate"
                exit="exit"
                className="flex flex-col items-center"
              >
                <h1 className="max-w-[900px] text-[40px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-primary sm:text-[56px] lg:text-[64px]">
                  <span className="block">{activePersona.headlineLines[0]}</span>
                  <span className="block">{activePersona.headlineLines[1]}</span>
                </h1>

                <p className="mt-5 max-w-[672px] text-[16px] font-medium leading-[1.45] tracking-[-0.02em] text-ink-primary sm:text-[17px]">
                  {activePersona.subheadline}
                  {activePersona.hasEngineerLinks && (
                    <>
                      {HERO_ENGINEER_LINKS.prefix}
                      <Link
                        href={HERO_ENGINEER_LINKS.siteHref}
                        className="text-link-accent underline decoration-link-accent/60 underline-offset-4 transition-opacity hover:opacity-75"
                      >
                        {HERO_ENGINEER_LINKS.siteLabel}
                      </Link>
                      {HERO_ENGINEER_LINKS.middle}
                      <Link
                        href={HERO_ENGINEER_LINKS.oneHref}
                        className="text-link-accent underline decoration-link-accent/60 underline-offset-4 transition-opacity hover:opacity-75"
                      >
                        {HERO_ENGINEER_LINKS.oneLabel}
                      </Link>
                      {HERO_ENGINEER_LINKS.conjunction}
                      <a
                        href={HERO_ENGINEER_LINKS.tooHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link-accent underline decoration-link-accent/60 underline-offset-4 transition-opacity hover:opacity-75"
                      >
                        {HERO_ENGINEER_LINKS.tooLabel}
                      </a>
                      {HERO_ENGINEER_LINKS.suffix}
                    </>
                  )}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3 Interactive Pagination Dots */}
          <div
            className="mt-6 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Hero audience perspective"
          >
            {HERO_PERSONAS.map((persona, idx) => {
              const isActive = idx === personaIndex;
              return (
                <button
                  key={persona.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View ${persona.id} introduction`}
                  onClick={() => setPersonaIndex(idx)}
                  className={cn(
                    "h-2 w-2 cursor-pointer rounded-full transition-all duration-200",
                    isActive
                      ? "scale-110 bg-dot-active"
                      : "bg-dot-inactive hover:bg-ink-muted"
                  )}
                />
              );
            })}
          </div>

          {/* CTA Row */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Button variant="primary" href={SITE_CONFIG.emailHref} external>
              {HERO_CTA.primaryLabel}
            </Button>

            <Button
              variant="secondary"
              onClick={handleCyclePersona}
              className="group"
            >
              <span>{activePersona.secondaryCtaLabel}</span>
              <ArrowRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Button>
          </div>

          {/* Say Hello Social Row */}
          <SocialLinks
            label={HERO_CTA.sayHelloLabel}
            align="center"
            className="mt-24 sm:mt-44"
          />
        </motion.div>
      </Container>
    </section>
  );
}
