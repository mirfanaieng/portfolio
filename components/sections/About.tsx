import { education, person } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const facts = [
  { label: "Primary role", value: "AI Engineer" },
  { label: "Also", value: "Software Engineer" },
  { label: "Industry experience", value: `${person.experienceYears} years` },
  { label: "Degree", value: education.degree },
  { label: "CGPA", value: education.cgpa },
  { label: "Based in", value: person.shortLocation },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 lg:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="About"
          title={
            <>
              I build the parts of a system that have to{" "}
              <span className="text-gradient">actually work</span>.
            </>
          }
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-lead text-ink-soft">
                I spent {person.experienceYears} years as an AI Engineer at AI4LYF
                working across the full machine-learning lifecycle — preparing data,
                running experiments, developing models, evaluating whether the results
                could be trusted, and integrating the outcome into software people
                could operate.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="mt-6 text-lead text-ink-muted">
                That work spanned deep learning and classical machine learning: a
                Pix2Pix GAN for image reconstruction, CNN classifiers trained on hybrid
                real and synthetic datasets, gradient-boosted models for biomedical
                audio, and document automation built on computer vision and OCR. It
                also meant designing the data collection framework behind a 20K+ sample
                dataset, and the backend and validation workflows that kept it usable.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 text-lead text-ink-muted">
                Since October 2024 I have been working independently — building and
                deploying application prototypes across real estate, education,
                healthcare, retail, hospitality and packaging. The six projects in this
                portfolio come from that period. They are where the software
                engineering, the product thinking and the interface work meet.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <blockquote className="mt-10 border-l-2 border-accent/30 pl-6">
                <p className="text-lg leading-relaxed font-medium tracking-tight text-ink text-balance">
                  A model that nobody can use is not a finished piece of work. The
                  interesting engineering is usually in the distance between a result
                  and something someone can operate.
                </p>
              </blockquote>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="surface-card overflow-hidden shadow-soft">
                <div className="flex items-center justify-between border-b border-line bg-canvas-soft px-6 py-4">
                  <span className="eyebrow text-ink-muted">Profile</span>
                  <span className="font-mono text-[0.625rem] tracking-[0.14em] text-ink-faint uppercase">
                    Verified
                  </span>
                </div>

                <dl className="divide-y divide-line">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-baseline justify-between gap-6 px-6 py-4"
                    >
                      <dt className="font-mono text-[0.6875rem] tracking-[0.06em] text-ink-faint uppercase">
                        {fact.label}
                      </dt>
                      <dd className="text-right text-sm font-medium tracking-tight text-ink">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="border-t border-line bg-canvas-soft px-6 py-5">
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {education.degree}, {education.institution} · {education.period}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
