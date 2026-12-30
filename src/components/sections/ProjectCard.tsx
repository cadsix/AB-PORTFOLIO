"use client";

import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/types/portfolio";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface ProjectCardProps {
  project: ProjectItem;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const visualContent = (
    <div className="group relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-[26px] bg-surface-subtle">
      <Image
        src={project.imageSrc}
        alt={project.imageAlt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 1120px"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );

  return (
    <MotionReveal>
      <article className="w-full">
        {/* Header: Title + Year */}
        <div className="flex flex-col gap-0.5">
          <h3 className="text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-primary">
            {project.href ? (
              <Link
                href={project.href}
                className="transition-opacity hover:opacity-75"
              >
                {project.title}
              </Link>
            ) : (
              project.title
            )}
          </h3>
          <span className="text-[15px] font-normal leading-[1.2] tracking-[-0.02em] text-ink-secondary">
            {project.year}
          </span>
        </div>

        {/* Full-Width Showcase Mockup */}
        {project.href ? (
          <Link
            href={project.href}
            className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-primary"
          >
            {visualContent}
          </Link>
        ) : (
          visualContent
        )}

        {/* Caption & Project Statement */}
        <div className="mt-5">
          <p className="text-[15px] font-normal leading-[1.3] tracking-[-0.02em] text-ink-secondary">
            {project.caption}
          </p>
          <h4 className="mt-2.5 text-[24px] font-medium leading-[1.38] tracking-[-0.02em] text-ink-primary sm:text-[28px] lg:text-[32px]">
            {project.href ? (
              <Link
                href={project.href}
                className="transition-opacity hover:opacity-80"
              >
                {project.headline}
              </Link>
            ) : (
              project.headline
            )}
          </h4>
        </div>

        {/* Outlined 2-Column Metrics Container */}
        <div className="mt-6 grid grid-cols-1 gap-6 rounded-[20px] border border-border-card bg-surface-elevated p-6 sm:grid-cols-[1.55fr_1fr] sm:gap-10 sm:px-8 sm:py-7">
          {project.metrics.map((metric) => (
            <div key={metric.value} className="flex flex-col gap-1.5">
              <p className="text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-primary sm:text-[24px]">
                {metric.value}
              </p>
              <p className="text-[15px] font-normal leading-[1.35] tracking-[-0.01em] text-ink-primary/85">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </article>
    </MotionReveal>
  );
}
