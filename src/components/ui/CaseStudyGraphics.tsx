import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

/**
 * Outlined App Store & Play Store badges shown under "What was the problem?".
 */
export function StoreBadges() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-2 rounded-full border border-border-card bg-surface-elevated px-4 py-1.5 text-[14px] font-medium text-ink-primary">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        <span>App Store</span>
      </span>

      <span className="inline-flex items-center gap-2 rounded-full border border-border-card bg-surface-elevated px-4 py-1.5 text-[14px] font-medium text-ink-primary">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3 20.5v-17c0-.83.94-1.3 1.6-.8l14 8.5c.6.36.6 1.24 0 1.6l-14 8.5c-.66.5-1.6.03-1.6-.8z" />
        </svg>
        <span>Play Store</span>
      </span>
    </div>
  );
}

/**
 * Token-driven Research Methodologies cycle diagram matching the Framer case study.
 */
export function ResearchMethodologiesDiagram() {
  const steps = [
    { number: "01", title: "Collect data", desc: "User interviews, surveys & market studies" },
    { number: "02", title: "Analyze the information", desc: "Identify drop-offs, friction & trust gaps" },
    { number: "03", title: "Develop hypotheses", desc: "Map opportunities & lean feature scope" },
    { number: "04", title: "Implement changes", desc: "Prototype, validate & ship refinements" },
  ];

  return (
    <div className="w-full rounded-[24px] border border-border-card bg-surface-card p-8 sm:p-12 lg:p-16">
      <div className="mx-auto max-w-[820px]">
        <div className="flex flex-col items-center text-center">
          <span
            className="inline-flex h-16 w-16 items-center justify-center rounded-full text-[13px] font-semibold text-ink-inverse"
            style={{ backgroundColor: "var(--color-brand-figma-purple)" }}
          >
            UX
          </span>
          <h3 className="mt-4 text-[24px] font-medium tracking-[-0.02em] text-ink-primary sm:text-[28px]">
            Research Methodologies
          </h3>
          <p className="mt-1.5 text-[15px] text-ink-secondary">
            Iterative discovery cycle guiding every Olive Stock App decision
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col justify-between rounded-[16px] border border-border-subtle bg-surface-elevated p-5"
            >
              <span
                className="text-[13px] font-semibold"
                style={{ color: "var(--color-brand-figma-purple)" }}
              >
                {step.number}
              </span>
              <div className="mt-4">
                <p className="text-[16px] font-medium leading-[1.3] text-ink-primary">
                  {step.title}
                </p>
                <p className="mt-1.5 text-[13px] leading-[1.45] text-ink-secondary">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Dark studio process card ("Explorations · Sprints · Testing · Launch · Updates").
 */
export function DesignProcessCard() {
  const stages = ["Explorations", "Sprints", "Testing", "Launch", "Updates"];

  return (
    <div className="w-full rounded-[24px] bg-ink-primary px-8 py-12 text-ink-inverse sm:px-14 sm:py-16">
      <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
        <span className="relative h-20 w-20 overflow-hidden rounded-full border border-border-glass bg-ink-strong">
          <Image
            src={SITE_CONFIG.avatarSrc}
            alt={SITE_CONFIG.avatarAlt}
            fill
            sizes="80px"
            className="object-cover"
          />
        </span>

        <p className="mt-5 text-[15px] font-medium uppercase tracking-[0.08em] text-ink-inverse/70">
          Iterative Product Workflow
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {stages.map((stage, idx) => (
            <div key={stage} className="flex items-center gap-3">
              <span className="rounded-full border border-ink-inverse/20 bg-ink-inverse/10 px-5 py-2 text-[15px] font-medium text-ink-inverse">
                {stage}
              </span>
              {idx < stages.length - 1 && (
                <span aria-hidden="true" className="hidden text-ink-inverse/40 sm:inline">
                  &rarr;
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
