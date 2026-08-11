import { services } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";

export function Services() {
  return (
    <section className="border-y border-line bg-canvas-soft py-24 lg:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="What I Build"
          title={
            <>
              Six things I can take from a brief to something{" "}
              <span className="text-gradient">running</span>.
            </>
          }
        />

        <StaggerGroup
          as="ul"
          amount={0.05}
          className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <StaggerItem as="li" key={service.id} className="bg-canvas">
              <article className="group relative h-full p-7 transition-colors duration-500 hover:bg-white lg:p-8">
                {/* A hairline that draws itself in on hover — the only motion
                    on these tiles. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-linear-to-r from-accent via-violet to-cyan transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <span
                  data-numeric
                  className="font-mono text-[0.6875rem] text-ink-faint"
                >
                  {service.index}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {service.body}
                </p>
                <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5">
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="font-mono text-[0.6875rem] tracking-[0.02em] text-ink-faint"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
