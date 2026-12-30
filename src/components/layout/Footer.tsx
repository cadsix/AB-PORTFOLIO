"use client";

import { motion } from "framer-motion";
import { FOOTER_CONTENT } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import {
  FooterIdeaIcon,
  FooterPaperPlaneGraphic,
} from "@/components/ui/BrandGraphics";

export function Footer() {
  return (
    <footer className="pb-16 pt-16 sm:pb-20 sm:pt-24">
      <Container>
        <MotionReveal>
          {/* Top Row: Pastel Icon + Giant Display Heading */}
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-start sm:gap-7">
            <div className="sm:mt-2">
              <FooterIdeaIcon />
            </div>
            <h2 className="text-[44px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-primary sm:text-[60px] lg:text-[72px]">
              <span className="block">{FOOTER_CONTENT.headingLine1}</span>
              <span className="block">{FOOTER_CONTENT.headingLine2}</span>
            </h2>
          </div>

          {/* Middle Row: Description + Drop a Message CTA with Paper Plane */}
          <div className="mt-10 flex flex-col items-start justify-between gap-10 sm:mt-12 sm:flex-row sm:items-start">
            <p className="max-w-[360px] text-[16px] font-normal leading-[1.45] text-ink-primary sm:mt-3">
              {FOOTER_CONTENT.description}
            </p>

            <div className="relative pb-20 sm:pb-24">
              <Button variant="footer" href={FOOTER_CONTENT.ctaHref} external>
                {FOOTER_CONTENT.ctaLabel}
              </Button>

              <motion.div
                aria-hidden="true"
                animate={{ y: [0, -6, 0], rotate: [0, -3, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -bottom-1 -left-24"
              >
                <FooterPaperPlaneGraphic />
              </motion.div>
            </div>
          </div>

          {/* Bottom Row: Social Links */}
          <div className="mt-6 sm:mt-8">
            <SocialLinks label={FOOTER_CONTENT.sayHelloLabel} align="left" />
          </div>
        </MotionReveal>
      </Container>
    </footer>
  );
}
