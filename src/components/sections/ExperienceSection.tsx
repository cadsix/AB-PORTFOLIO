import { FEATURED_PROJECTS_HEADER } from "@/data/projects";
import { WORK_EXPERIENCE, WORK_EXPERIENCE_HEADER } from "@/data/about";
import { Container } from "@/components/ui/Container";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function ExperienceSection() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <MotionReveal className="flex flex-col items-center text-center">
          <EyebrowBadge label={FEATURED_PROJECTS_HEADER.eyebrow} />
          <h2 className="mt-5 text-[34px] font-medium leading-[1.2] tracking-[-0.01em] text-ink-primary sm:text-[42px] lg:text-[48px]">
            <span className="block">
              {FEATURED_PROJECTS_HEADER.headingLine1}
            </span>
            <span className="block">
              {FEATURED_PROJECTS_HEADER.headingLine2}
            </span>
          </h2>
        </MotionReveal>

        <div className="mt-16 sm:mt-20">
          <MotionReveal>
            <p className="text-[14px] font-medium text-ink-muted">
              {WORK_EXPERIENCE_HEADER.sectionLabel}
            </p>
          </MotionReveal>

          <div className="mt-8 space-y-12 sm:space-y-14">
            {WORK_EXPERIENCE.map((item) => (
              <MotionReveal key={item.id}>
                <article className="border-b border-border-subtle pb-10 last:border-b-0 last:pb-0">
                  <span className="text-[14px] font-normal text-ink-muted">
                    {item.period}
                  </span>
                  <h3 className="mt-2 text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-primary sm:text-[32px]">
                    {item.projectTitle}
                  </h3>
                  <p className="mt-2 text-[14px] font-normal text-ink-muted">
                    {item.location}
                  </p>
                  <p className="mt-1 text-[16px] font-normal text-ink-secondary">
                    {item.role}
                  </p>
                  <p className="mt-5 max-w-[680px] text-[16px] font-normal leading-[1.5] text-ink-primary">
                    {item.summary}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
