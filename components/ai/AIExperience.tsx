import { aiWork } from "@/data/ai-work";
import { AIPipeline } from "./AIPipeline";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * The professional AI work. Placed before the project showcase on purpose —
 * this is the primary identity, and the web work is the supporting evidence.
 */
export function AIExperience() {
  return (
    <section
      id="ai-engineering"
      className="relative scroll-mt-24 overflow-hidden border-y border-line py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-b from-canvas-soft via-white to-canvas-soft" />
        <div className="absolute top-1/4 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.09),transparent)]" />
        <div className="absolute -right-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.08),transparent)]" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="AI Engineering"
          title={
            <>
              From experimentation to{" "}
              <span className="text-gradient">usable software</span>.
            </>
          }
          description="Three and a half years at AI4LYF, working the whole lifecycle rather than one slice of it. Select a stage to see what that stage involved."
        />

        <Reveal delay={0.1} className="mt-14 lg:mt-16">
          <AIPipeline />
        </Reveal>

        <div className="mt-20 lg:mt-24">
          <Reveal>
            <div className="flex items-center gap-4">
              <h3 className="eyebrow text-ink-muted">Selected AI work</h3>
              <span aria-hidden="true" className="rule-fade flex-1" />
            </div>
          </Reveal>

          <StaggerGroup
            as="ul"
            amount={0.06}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {aiWork.map((card) => (
              <StaggerItem as="li" key={card.id}>
                <article className="group surface-card h-full bg-white/70 p-6 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-lift">
                  <p className="eyebrow text-accent-deep">{card.discipline}</p>
                  <h4 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                    {card.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {card.body}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
                    {card.stack.map((item) => (
                      <li
                        key={item}
                        className="font-mono text-[0.6875rem] tracking-[0.02em] text-ink-faint after:mx-1.5 after:content-['·'] last:after:content-['']"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
