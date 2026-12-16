import type { Metadata } from "next";
import { AboutHeroSection } from "@/components/sections/AboutHeroSection";
import { AboutBioSection } from "@/components/sections/AboutBioSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { StackSection } from "@/components/sections/StackSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export const metadata: Metadata = {
  title: "About Me | Eric Amenyitor",
  description:
    "I'm Eric, a User Interface & User Experience Designer & No-Code Developer crafting fintech, SaaS, mobile app & website products.",
};

export default function AboutMePage() {
  return (
    <>
      <AboutHeroSection />
      <AboutBioSection />
      <ExperienceSection />
      <StackSection />
      <TestimonialsSection />
    </>
  );
}
