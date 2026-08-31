"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import type { GenAIProject } from "@/data/genai";
import { ArrowUpRightIcon } from "@/components/ui/Button";
import { BrowserFrame } from "@/components/work/BrowserFrame";
import { cn } from "@/lib/utils";
import { transitions } from "@/lib/motion";

const accentRing: Record<GenAIProject["accent"], string> = {
  blue: "from-accent/14 to-transparent",
  violet: "from-violet/14 to-transparent",
};

/**
 * One retrieval system.
 *
 * The engineering decisions are the substance here, but six paragraphs inside
 * a card is a wall. Each one collapses to its heading — together they read as
 * a table of contents a technical reader can open where they care.
 */
export function GenAICard({ project }: { project: GenAIProject }) {
  const [open, setOpen] = useState<string | null>(project.decisions[0].label);
  const reduced = useReducedMotion();

  return (
    <article className="group/card relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-canvas transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-line-strong hover:shadow-lift">
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-radial opacity-0 transition-opacity duration-700 group-hover/card:opacity-100",
          accentRing[project.accent],
        )}
      />

      <div className="p-4 pb-0 sm:p-5 sm:pb-0">
        <BrowserFrame url={project.liveUrl} className="shadow-soft">
          <div className="relative aspect-16/10 overflow-hidden bg-canvas-soft">
            <Image
              src={project.shot}
              alt={`${project.title} — the running demo`}
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover object-left-top transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-[1.02]"
            />
          </div>
        </BrowserFrame>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span data-numeric className="font-mono text-xs text-ink-faint">
            {project.index}
          </span>
          <span aria-hidden="true" className="h-px w-5 bg-line-strong" />
          <span className="eyebrow text-ink-muted">{project.category}</span>
          <span className="rounded-full border border-accent/20 bg-accent-soft px-2.5 py-0.5 font-mono text-[0.625rem] tracking-[0.06em] text-accent-deep uppercase">
            {project.status}
          </span>
        </div>

        <h3 className="mt-4 text-heading font-semibold tracking-tight text-ink">
          {project.title}
        </h3>
        <p className="mt-1.5 font-mono text-[0.6875rem] tracking-[0.04em] text-ink-faint">
          {project.tagline}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-ink-muted">{project.summary}</p>

        {/* The pipeline, in the order it actually runs. */}
        <div className="mt-7">
          <p className="eyebrow text-ink-faint">Pipeline</p>
          <ol className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2">
            {project.pipeline.map((stage, i) => (
              <li key={stage} className="flex items-center gap-1.5">
                <span className="rounded-md border border-line bg-canvas-soft px-2 py-1 font-mono text-[0.625rem] tracking-[0.03em] whitespace-nowrap text-ink-soft">
                  {stage}
                </span>
                {i < project.pipeline.length - 1 ? (
                  <span aria-hidden="true" className="text-[0.625rem] text-ink-faint">
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-7">
          <p className="eyebrow text-ink-faint">Engineering decisions</p>
          <ul className="mt-3 divide-y divide-line border-t border-line">
            {project.decisions.map((decision) => {
              const expanded = open === decision.label;
              return (
                <li key={decision.label}>
                  <button
                    type="button"
                    onClick={() => setOpen(expanded ? null : decision.label)}
                    aria-expanded={expanded}
                    className="group/row relative z-10 flex w-full items-start justify-between gap-4 py-3 text-left"
                  >
                    <span
                      className={cn(
                        "text-sm font-medium tracking-tight transition-colors duration-300",
                        expanded ? "text-ink" : "text-ink-soft group-hover/row:text-ink",
                      )}
                    >
                      {decision.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line text-ink-muted transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        expanded && "rotate-45 border-ink bg-ink text-white",
                      )}
                    >
                      <svg viewBox="0 0 12 12" className="h-2 w-2" fill="none">
                        <path
                          d="M6 1.5v9M1.5 6h9"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {expanded ? (
                      <motion.div
                        initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={transitions.fast}
                        className="overflow-hidden"
                      >
                        <p className="pr-9 pb-4 text-sm leading-relaxed text-ink-muted">
                          {decision.body}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>

        <ul className="mt-7 flex flex-wrap gap-x-3 gap-y-1.5">
          {project.tech.map((item) => (
            <li
              key={item}
              className="font-mono text-[0.6875rem] tracking-[0.02em] text-ink-faint"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-6">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent-deep"
          >
            Open the live demo
            <ArrowUpRightIcon className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
          >
            Source
            <ArrowUpRightIcon className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
