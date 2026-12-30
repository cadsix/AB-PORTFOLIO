import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/types/portfolio";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import {
  DesignProcessCard,
  ResearchMethodologiesDiagram,
  StoreBadges,
} from "@/components/ui/CaseStudyGraphics";

interface CaseStudyContentProps {
  study: CaseStudy;
}

export function CaseStudyContent({ study }: CaseStudyContentProps) {
  const marqueeTags = [...study.scopeTags, ...study.scopeTags, ...study.scopeTags];

  return (
    <article className="pb-12 pt-16 sm:pt-24">
      <Container>
        {/* Top Header: Stacked Label & Year + 3-Line Display Headline */}
        <MotionReveal>
          <div className="flex flex-col gap-0.5">
            <span className="text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-primary">
              {study.projectLabel}
            </span>
            <span className="text-[15px] font-normal leading-[1.2] text-ink-secondary">
              {study.year}
            </span>
          </div>

          <h1 className="mt-6 max-w-[900px] text-[38px] font-normal leading-[1.16] tracking-[-0.02em] text-ink-primary sm:text-[54px] lg:text-[64px]">
            {study.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        </MotionReveal>

        {/* Centered Medium-Width Hero Mockup (positioned ABOVE scrolling tags marquee) */}
        <MotionReveal delay={0.08} className="mt-12 sm:mt-16">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[740px] overflow-hidden rounded-[24px] bg-surface-subtle">
            <Image
              src={study.heroImageSrc}
              alt={study.heroImageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 740px"
              className="object-cover"
            />
          </div>
        </MotionReveal>

        {/* Horizontal Scrolling Scope Tags Marquee (no pill borders) */}
        <div className="marquee-wrapper edge-fade-mask mt-12 overflow-hidden sm:mt-16">
          <div className="animate-marquee-slow gap-12 py-2 sm:gap-16">
            {marqueeTags.map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="shrink-0 text-[16px] font-medium tracking-[-0.01em] text-ink-primary sm:text-[18px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 4-Column Project Metadata */}
        <MotionReveal delay={0.1}>
          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-border-subtle pt-10 sm:mt-14 sm:grid-cols-4">
            <div>
              <h2 className="text-[14px] font-medium text-ink-muted">
                My Role
              </h2>
              <ul className="mt-3 space-y-1.5 text-[15px] text-ink-primary">
                {study.meta.role.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[14px] font-medium text-ink-muted">
                Deliverables
              </h2>
              <ul className="mt-3 space-y-1.5 text-[15px] text-ink-primary">
                {study.meta.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[14px] font-medium text-ink-muted">
                Collaborators
              </h2>
              <ul className="mt-3 space-y-1.5 text-[15px] text-ink-primary">
                {study.meta.collaborators.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[14px] font-medium text-ink-muted">Year</h2>
              <p className="mt-3 text-[15px] text-ink-primary">
                {study.meta.year}
              </p>
            </div>
          </div>
        </MotionReveal>

        {/* Ordered Long-Form Editorial Prose & Visual Showcases */}
        <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-20">
          {study.blocks.map((block) => {
            if (block.type === "prose") {
              return (
                <MotionReveal key={block.id}>
                  <section className="max-w-[680px]">
                    {block.heading && (
                      <h2 className="text-[26px] font-medium leading-[1.25] tracking-[-0.02em] text-ink-primary sm:text-[32px]">
                        {block.heading}
                      </h2>
                    )}

                    <div className="mt-5 space-y-5 text-[16px] font-normal leading-[1.65] text-ink-primary">
                      {block.paragraphs.map((text, idx) => (
                        <p key={idx}>{text}</p>
                      ))}
                    </div>

                    {block.emphasisLine && (
                      <p className="mt-6 text-[17px] font-medium leading-[1.45] text-ink-strong">
                        {block.emphasisLine}
                      </p>
                    )}

                    {block.showStoreBadges && <StoreBadges />}

                    {block.subBlocks && (
                      <div className="mt-8 space-y-7">
                        {block.subBlocks.map((sub, idx) => (
                          <div key={idx}>
                            {sub.heading && (
                              <h3 className="text-[18px] font-semibold leading-[1.35] text-ink-primary">
                                {sub.heading}
                              </h3>
                            )}
                            <p className="mt-2 text-[16px] font-normal leading-[1.65] text-ink-primary">
                              {sub.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                </MotionReveal>
              );
            }

            if (block.type === "bullets") {
              return (
                <MotionReveal key={block.id}>
                  <section className="max-w-[680px]">
                    <h2 className="text-[26px] font-medium leading-[1.25] tracking-[-0.02em] text-ink-primary sm:text-[32px]">
                      {block.heading}
                    </h2>
                    <ul className="mt-5 list-disc space-y-3.5 pl-5 text-[16px] font-normal leading-[1.65] text-ink-primary">
                      {block.items.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </section>
                </MotionReveal>
              );
            }

            if (block.type === "showcase") {
              return (
                <MotionReveal key={block.id}>
                  <figure className="w-full">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-surface-subtle">
                      <Image
                        src={block.imageSrc}
                        alt={block.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 1152px"
                        className="object-cover"
                      />
                    </div>
                  </figure>
                </MotionReveal>
              );
            }

            if (block.type === "research-diagram") {
              return (
                <MotionReveal key={block.id}>
                  <ResearchMethodologiesDiagram />
                </MotionReveal>
              );
            }

            if (block.type === "process-card") {
              return (
                <MotionReveal key={block.id}>
                  <DesignProcessCard />
                </MotionReveal>
              );
            }

            if (block.type === "next-project-badge") {
              return (
                <MotionReveal key={block.id} className="flex justify-center py-4">
                  <Link
                    href="/#portfolio"
                    className="rounded-full border border-border-card bg-surface-elevated px-6 py-2.5 text-[15px] font-medium text-ink-primary shadow-sm transition-opacity hover:opacity-75"
                  >
                    {block.label}
                  </Link>
                </MotionReveal>
              );
            }

            return null;
          })}
        </div>
      </Container>
    </article>
  );
}
