import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { projects } from "@/data/projects";
import { ArrowIcon, ArrowUpRightIcon } from "@/components/ui/Button";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Six applications designed, engineered and deployed — 3D packaging, e-commerce, a multi-role school platform, property discovery, hospitality and healthcare. Next.js, React, Three.js.",
  alternates: { canonical: "/work" },
};

export default function WorkIndexPage() {
  return (
    <>
      <header className="relative overflow-hidden pt-32 pb-14 sm:pt-36 lg:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="grid-field absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" />
          <div className="absolute -top-48 left-1/2 h-[34rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.09),rgba(124,58,237,0.05),transparent)]" />
        </div>

        <div className="container-page">
          <Reveal>
            <p className="eyebrow flex items-center gap-2.5 text-ink-muted">
              <span
                aria-hidden="true"
                className="h-px w-6 bg-linear-to-r from-accent to-violet"
              />
              Work
            </p>
          </Reveal>

          <TextReveal
            as="h1"
            immediate
            delay={0.08}
            className="mt-6 text-display font-semibold text-ink"
            lines={["Six builds, six", "different problems."]}
          />

          <Reveal delay={0.24}>
            <p className="mt-7 max-w-2xl text-lead text-ink-muted">
              Every project here is live and open source. The case studies describe
              what is in the running build — nothing is claimed that the source does
              not contain.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="container-page py-14 lg:py-20">
        <StaggerGroup as="ul" amount={0.06} className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <StaggerItem as="li" key={project.slug}>
              <article className="group surface-card relative flex h-full flex-col overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-lift">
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

                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors duration-300 group-hover:text-accent-deep"
                    >
                      <span aria-hidden="true" className="absolute inset-0 z-0" />
                      {project.title}
                    </Link>
                  </h2>

                  <p className="mt-1.5 font-mono text-[0.6875rem] tracking-[0.04em] text-ink-faint">
                    {project.subject} · {project.status}
                  </p>

                  <p className="mt-4 mb-6 text-sm leading-relaxed text-ink-muted">
                    {project.summary}
                  </p>

                  {/* mt-auto so the action row sits on the card floor
                      regardless of how long the description runs. */}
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
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                    >
                      Source
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </>
  );
}
