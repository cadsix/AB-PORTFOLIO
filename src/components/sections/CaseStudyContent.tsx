import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { CaseStudy } from "@/types/portfolio";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface CaseStudyContentProps {
  study: CaseStudy;
}

export function CaseStudyContent({ study }: CaseStudyContentProps) {
  return (
    <article className="pb-12 pt-12 sm:pt-16">
      <Container>
        <MotionReveal>
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-ink-muted transition-colors hover:text-ink-primary"
          >
            <ArrowLeft size={16} />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-8 flex items-center gap-3 text-[15px] text-ink-secondary">
            <span className="font-medium text-ink-primary">
              {study.projectLabel}
            </span>
            <span aria-hidden="true">/</span>
            <span>{study.year}</span>
          </div>

          <h1 className="mt-4 max-w-[900px] text-[38px] font-medium leading-[1.16] tracking-[-0.02em] text-ink-primary sm:text-[54px] lg:text-[64px]">
            {study.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          {/* Scope Tags */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {study.scopeTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border-default bg-surface-elevated px-4 py-1.5 text-[14px] font-medium text-ink-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        </MotionReveal>

        {/* Hero Showcase Image */}
        <MotionReveal delay={0.08} className="mt-10">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-surface-subtle">
            <Image
              src={study.heroImageSrc}
              alt={study.heroImageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1120px"
              className="object-cover"
            />
          </div>
        </MotionReveal>

        {/* 4-Column Project Metadata */}
        <MotionReveal delay={0.1}>
          <div className="mt-10 grid grid-cols-2 gap-8 border-y border-border-subtle py-8 sm:grid-cols-4">
            <div>
              <h2 className="text-[14px] font-medium text-ink-muted">
                My Role
              </h2>
              <ul className="mt-2.5 space-y-1 text-[15px] text-ink-primary">
                {study.meta.role.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[14px] font-medium text-ink-muted">
                Deliverables
              </h2>
              <ul className="mt-2.5 space-y-1 text-[15px] text-ink-primary">
                {study.meta.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[14px] font-medium text-ink-muted">
                Collaborators
              </h2>
              <ul className="mt-2.5 space-y-1 text-[15px] text-ink-primary">
                {study.meta.collaborators.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[14px] font-medium text-ink-muted">Year</h2>
              <p className="mt-2.5 text-[15px] text-ink-primary">
                {study.meta.year}
              </p>
            </div>
          </div>
        </MotionReveal>

        {/* Impact Metrics Bar */}
        <MotionReveal delay={0.12}>
          <div className="mt-10 grid grid-cols-1 gap-6 rounded-[16px] border border-border-subtle bg-surface-elevated p-6 sm:grid-cols-2 sm:gap-10 sm:px-8 sm:py-7">
            {study.metrics.map((metric) => (
              <div key={metric.value} className="flex flex-col gap-1.5">
                <p className="text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-primary sm:text-[26px]">
                  {metric.value}
                </p>
                <p className="text-[15px] text-ink-secondary">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>

        {/* Long-Form Editorial Narrative Sections */}
        <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-20">
          {study.sections.map((section) => (
            <MotionReveal key={section.id}>
              <section className="max-w-[820px]">
                {section.eyebrow && (
                  <span className="text-[14px] font-medium uppercase tracking-[0.06em] text-ink-muted">
                    {section.eyebrow}
                  </span>
                )}
                <h2 className="mt-2 text-[28px] font-medium leading-[1.25] tracking-[-0.02em] text-ink-primary sm:text-[36px]">
                  {section.heading}
                </h2>
                <div className="mt-5 space-y-4 text-[16px] leading-[1.65] text-ink-secondary sm:text-[17px]">
                  {section.paragraphs.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>

                {section.highlights && (
                  <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                    {section.highlights.map((card) => (
                      <div
                        key={card.title}
                        className="rounded-[16px] bg-surface-card p-6"
                      >
                        <h3 className="text-[18px] font-medium leading-[1.3] text-ink-primary">
                          {card.title}
                        </h3>
                        <p className="mt-2.5 text-[15px] leading-[1.55] text-ink-secondary">
                          {card.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </article>
  );
}
