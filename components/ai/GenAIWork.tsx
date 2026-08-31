import { genAIProjects } from "@/data/genai";
import { GenAICard } from "./GenAICard";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Shipped generative-AI work.
 *
 * Sits directly after the professional AI experience and before the product
 * builds: the claim about LLMs and RAG in the skills section is made good here,
 * with two systems anyone can open and read the source of.
 */
export function GenAIWork() {
  return (
    <section
      id="gen-ai"
      className="scroll-mt-24 border-b border-line bg-canvas-soft py-24 lg:py-32"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Generative AI"
          title={
            <>
              Retrieval-augmented generation, built{" "}
              <span className="text-gradient">twice on purpose</span>.
            </>
          }
          description="The first strips RAG down to visible code — no framework, every stage written out. The second rebuilds the same problem with the retrieval, conversation handling and failure behaviour a real deployment needs. Both are live, and both are open source."
        />

        <StaggerGroup
          as="ul"
          amount={0.08}
          className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8"
        >
          {genAIProjects.map((project) => (
            <StaggerItem as="li" key={project.id} className="h-full min-w-0">
              <GenAICard project={project} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
