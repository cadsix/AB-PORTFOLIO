import Image from "next/image";
import {
  ABOUT_HERO,
  ABOUT_PHOTOS,
  ABOUT_QUICK_FACTS,
} from "@/data/about";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function AboutHeroSection() {
  // Repeat photos so the marquee loop is always wider than desktop viewports
  const marqueePhotos = [
    ...ABOUT_PHOTOS,
    ...ABOUT_PHOTOS,
    ...ABOUT_PHOTOS,
    ...ABOUT_PHOTOS,
  ];

  return (
    <section className="pb-16 pt-14 sm:pb-20 sm:pt-20">
      <Container>
        <MotionReveal>
          <h1 className="max-w-[920px] text-[36px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-primary sm:text-[50px] lg:text-[58px]">
            {ABOUT_HERO.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        </MotionReveal>
      </Container>

      {/* Grayscale Personal Photo Marquee */}
      <div className="marquee-wrapper edge-fade-mask mx-auto mt-12 max-w-[1440px] overflow-hidden sm:mt-16">
        <div className="animate-marquee-slow gap-5 py-2">
          {marqueePhotos.map((photo, index) => (
            <figure
              key={`${photo.id}-${index}`}
              className="relative aspect-[4/3] w-[240px] shrink-0 overflow-hidden rounded-[16px] bg-surface-card sm:w-[290px]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="290px"
                className="object-cover grayscale transition-transform duration-500 hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </div>

      {/* 3-Column Quick Facts Row */}
      <Container className="mt-10 sm:mt-12">
        <MotionReveal delay={0.08}>
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
            {ABOUT_QUICK_FACTS.map((fact) => (
              <div key={fact.label} className="flex flex-col items-center gap-2">
                <span className="inline-flex items-center gap-2 text-[14px] font-normal text-ink-muted">
                  <span>{fact.label}</span>
                  {fact.showAvailabilityDot && (
                    <span
                      className="status-dot-glow inline-block h-2 w-2 rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <p className="text-[18px] font-medium leading-[1.3] tracking-[-0.01em] text-ink-primary sm:text-[20px]">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
