import type { Metadata } from "next";
import { OLIVE_STOCK_CASE_STUDY } from "@/data/case-studies";
import { CaseStudyContent } from "@/components/sections/CaseStudyContent";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export const metadata: Metadata = {
  title: "Olive Stock App Case Study | Eric Amenyitor",
  description:
    "Crafting an innovative all-in-one financial experience empowering Africans with borderless investment opportunities.",
};

export default function OliveStockAppPage() {
  return (
    <>
      <CaseStudyContent study={OLIVE_STOCK_CASE_STUDY} />
      <TestimonialsSection />
    </>
  );
}
