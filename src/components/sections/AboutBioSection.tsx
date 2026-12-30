import { ABOUT_BIO } from "@/data/about";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";

const BOLD_HIGHLIGHTS = [
  "Medium",
  "Zondatec Ghana Ltd (Official Company Page)",
];

function renderWithHighlights(text: string) {
  const pattern = new RegExp(
    `(${BOLD_HIGHLIGHTS.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "g"
  );

  return text.split(pattern).map((part, idx) =>
    BOLD_HIGHLIGHTS.includes(part) ? (
      <strong key={idx} className="font-semibold text-ink-strong">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export function AboutBioSection() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <MotionReveal className="max-w-[660px]">
          <p className="text-[24px] font-medium leading-[1.38] tracking-[-0.02em] text-ink-primary sm:text-[30px]">
            {ABOUT_BIO.lead}
          </p>

          <div className="mt-8 space-y-6 text-[16px] font-normal leading-[1.65] text-ink-primary">
            {ABOUT_BIO.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{renderWithHighlights(paragraph)}</p>
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
