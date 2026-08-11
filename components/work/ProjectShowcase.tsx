import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/data/projects";
import { ArrowIcon, ArrowUpRightIcon } from "@/components/ui/Button";
import { BrowserFrame } from "./BrowserFrame";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const accentRing: Record<Project["accent"], string> = {
  blue: "from-accent/16 to-transparent",
  violet: "from-violet/16 to-transparent",
  cyan: "from-cyan/18 to-transparent",
};

/**
 * One featured project, as an editorial spread rather than a card.
 *
 * The visual and the copy swap sides down the page so the eye has to travel,
 * which is what stops four projects in a row reading as a grid.
 */
export function ProjectShowcase({
  project,
  reversed,
  priority,
}: {
  project: Project;
  reversed: boolean;
  priority?: boolean;
}) {
  return (
    <article className="group/project relative">
      <div
        className={cn(
          "grid items-center gap-8 lg:grid-cols-12 lg:gap-14",
          reversed && "lg:[&>*:first-child]:order-2",
        )}
      >
        {/* Visual */}
        {/* No link of its own — the stretched heading link below covers the
            whole spread, and nesting a second one inside it would be invalid. */}
        <Reveal className="lg:col-span-7">
          <div className="relative">
            <div
              aria-hidden="true"
              className={cn(
                "absolute -inset-x-6 -inset-y-8 -z-10 rounded-[2.5rem] bg-radial opacity-0 transition-opacity duration-700 group-hover/project:opacity-100",
                accentRing[project.accent],
              )}
            />
            <BrowserFrame
              url={project.liveUrl}
              className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/project:-translate-y-1.5"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-canvas-soft sm:aspect-16/9">
                <Image
                  src={project.desktopShot}
                  alt={`${project.title} — the live deployment`}
                  fill
                  priority={priority}
                  sizes="(min-width: 1024px) 62vw, 100vw"
                  className="object-cover object-top transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/project:scale-[1.035]"
                />
              </div>
            </BrowserFrame>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="lg:col-span-5">
          <Reveal delay={0.08}>
            <div className="flex items-center gap-4">
              <span
                data-numeric
                className="font-mono text-sm font-medium text-ink-faint"
              >
                {project.index}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
              <span className="eyebrow text-ink-muted">{project.category}</span>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <h3 className="mt-5 text-heading font-semibold tracking-tight text-ink">
              <Link
                href={`/work/${project.slug}`}
                className="transition-colors duration-300 hover:text-accent-deep"
              >
                {/* Stretched hit area so the whole spread is clickable, while
                    the nested links above stay on their own layer. */}
                <span className="absolute inset-0 z-0" aria-hidden="true" />
                {project.title}
              </Link>
            </h3>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-2 font-mono text-xs tracking-[0.04em] text-ink-faint">
              {project.subject} · {project.status}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 leading-relaxed text-ink-muted">{project.summary}</p>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="font-mono text-[0.6875rem] tracking-[0.02em] text-ink-faint"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="relative z-10 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={`/work/${project.slug}`}
                className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent-deep"
              >
                Case Study
                <ArrowIcon />
              </Link>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                Live Demo
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                Source
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
