import { About } from "@/components/sections/About";
import { AdditionalWork } from "@/components/sections/AdditionalWork";
import { AIExperience } from "@/components/ai/AIExperience";
import { CapabilityStrip } from "@/components/sections/CapabilityStrip";
import { ContactSection } from "@/components/contact/ContactSection";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { GenAIWork } from "@/components/ai/GenAIWork";
import { Hero } from "@/components/hero/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";

/**
 * The narrative, in order: who this is → what they can do → the professional AI
 * work → the generative-AI systems built on it → the products → the capability
 * behind them → how the work runs → the record → everything else → an ask.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <About />
      <AIExperience />
      <GenAIWork />
      <FeaturedWork />
      <Skills />
      <Services />
      <Process />
      <ExperienceTimeline />
      <AdditionalWork />
      <ContactSection />
    </>
  );
}
