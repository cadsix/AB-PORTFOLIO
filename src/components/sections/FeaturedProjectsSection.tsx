import {
  FEATURED_PROJECTS,
  FEATURED_PROJECTS_HEADER,
} from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ProjectCard } from "@/components/sections/ProjectCard";

export function FeaturedProjectsSection() {
  return (
    <section id="portfolio" className="scroll-mt-28 py-16 sm:py-24">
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

        <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-28">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              priority={index === 0}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
