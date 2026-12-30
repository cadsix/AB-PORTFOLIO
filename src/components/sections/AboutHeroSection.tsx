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
    <section className="pb-20 pt-24 sm:pb-28 sm:pt-36">
      <Container>
        <MotionReveal>
          <h1 className="max-w-[980px] text-[34px] font-medium leading-[1.22] tracking-[-0.02em] text-ink-primary sm:text-[44px] lg:text-[50px]">
            {ABOUT_HERO.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        </MotionReveal>

        {/* Grayscale Personal Photo Marquee (contained within main column) */}
        <div className="marquee-wrapper edge-fade-mask mt-14 overflow-hidden sm:mt-20">
          <div className="animate-marquee-slow gap-16 py-2 sm:gap-24">
            {marqueePhotos.map((photo, index) => (
              <figure
                key={`${photo.id}-${index}`}
                className="relative h-[160px] w-[215px] shrink-0 overflow-hidden rounded-[12px] bg-surface-card"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="215px"
                  className="object-cover grayscale transition-transform duration-500 hover:scale-105"
                />
              </figure>
            ))}
          </div>
        </div>

        {/* 3-Column Quick Facts Row */}
        <MotionReveal delay={0.08} className="mt-16 sm:mt-24">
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
