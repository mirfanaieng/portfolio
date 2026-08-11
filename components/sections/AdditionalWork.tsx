import Image from "next/image";
import Link from "next/link";

import { additionalProjects } from "@/data/projects";
import { ArrowIcon, ArrowUpRightIcon } from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Deliberately smaller than the featured spreads — a curated portfolio is
 *  not a democratic one. */
export function AdditionalWork() {
  return (
    <section className="border-t border-line bg-canvas-soft py-24 lg:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Additional Work"
          title="Two more shipped builds"
          description="Different industries, the same engineering discipline — each one solving a problem the category usually skips."
        />

        <StaggerGroup as="ul" className="mt-14 grid gap-6 md:grid-cols-2">
          {additionalProjects.map((project) => (
            <StaggerItem as="li" key={project.slug}>
              <article className="group surface-card relative flex h-full flex-col overflow-hidden bg-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-lift">
                <div className="relative aspect-16/10 shrink-0 overflow-hidden border-b border-line bg-canvas-mist">
                  <Image
                    src={project.desktopShot}
                    alt={`${project.title} — the live deployment`}
                    fill
                    sizes="(min-width: 768px) 46vw, 100vw"
                    className="object-cover object-top transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span data-numeric className="font-mono text-xs text-ink-faint">
                      {project.index}
                    </span>
                    <span aria-hidden="true" className="h-px w-5 bg-line-strong" />
                    <span className="eyebrow text-ink-muted">{project.category}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors duration-300 group-hover:text-accent-deep"
                    >
                      <span aria-hidden="true" className="absolute inset-0 z-0" />
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-1.5 font-mono text-[0.6875rem] tracking-[0.04em] text-ink-faint">
                    {project.subject} · {project.status}
                  </p>

                  <p className="mt-4 mb-6 text-sm leading-relaxed text-ink-muted">
                    {project.summary}
                  </p>

                  <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5">
                    <Link
                      href={`/work/${project.slug}`}
                      className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent-deep"
                    >
                      Case Study
                      <ArrowIcon className="group-hover/link:translate-x-0.5" />
                    </Link>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                    >
                      Live Demo
                      <ArrowUpRightIcon className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
