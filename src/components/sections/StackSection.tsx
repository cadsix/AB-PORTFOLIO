"use client";

import { ArrowRight } from "lucide-react";
import { STACK_HEADER, STACK_ITEMS } from "@/data/stack";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { StackIcon } from "@/components/ui/StackIcon";

export function StackSection() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <MotionReveal>
          <h2 className="text-[32px] font-medium leading-[1.2] tracking-[-0.02em] text-ink-primary sm:text-[40px]">
            {STACK_HEADER.heading}
          </h2>
          <p className="mt-2.5 text-[16px] font-normal leading-[1.4] text-ink-primary">
            {STACK_HEADER.subtitle}
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <div className="mx-auto mt-14 grid max-w-[980px] grid-cols-1 gap-y-10 sm:mt-16 sm:grid-cols-2 sm:gap-x-36 sm:gap-y-14 lg:gap-x-48">
            {STACK_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl py-1.5 transition-opacity hover:opacity-85"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center">
                    <StackIcon tool={item.id} />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[18px] font-medium leading-[1.2] text-ink-strong">
                      {item.name}
                    </span>
                    <span className="text-[15px] font-normal leading-[1.2] text-ink-muted">
                      {item.category}
                    </span>
                  </div>
                </div>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink-primary"
                />
              </a>
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
