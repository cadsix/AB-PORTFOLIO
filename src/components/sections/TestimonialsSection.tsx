import Image from "next/image";
import { TESTIMONIALS, TESTIMONIALS_HEADER } from "@/data/testimonials";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function TestimonialsSection() {
  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <MotionReveal>
          <h2 className="text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-primary sm:text-[32px]">
            {TESTIMONIALS_HEADER.heading}
          </h2>
          <p className="mt-2.5 text-[16px] font-normal leading-[1.4] text-ink-primary">
            {TESTIMONIALS_HEADER.subtitle}
          </p>
        </MotionReveal>
      </Container>

      {/* Edge-Faded Infinite Horizontal Marquee */}
      <div className="marquee-wrapper edge-fade-mask mx-auto mt-10 max-w-[1440px] overflow-hidden sm:mt-12">
        <div className="animate-marquee gap-6 py-2">
          {marqueeItems.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className="flex min-h-[420px] w-[340px] shrink-0 flex-col justify-between rounded-[16px] bg-surface-card p-8 sm:w-[420px] sm:p-9"
            >
              <div className="flex flex-1 flex-col justify-center">
                <span
                  aria-hidden="true"
                  className="block select-none font-serif text-[76px] font-bold leading-[0.75] text-ink-quote"
                >
                  &ldquo;
                </span>
                <p className="mt-5 text-[15px] font-normal leading-[1.5] text-ink-strong sm:text-[16px]">
                  {item.quote}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-border-subtle">
                  <Image
                    src={item.avatarSrc}
                    alt={item.author}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </span>
                <div className="flex flex-col">
                  <span className="text-[17px] font-medium leading-[1.2] text-ink-strong sm:text-[18px]">
                    {item.author}
                  </span>
                  <span className="mt-0.5 text-[15px] font-normal leading-[1.2] text-ink-secondary">
                    {item.role}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
