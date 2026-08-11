"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { continuousLearning, education } from "@/data/site";
import { roles } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { transitions } from "@/lib/motion";

/**
 * The timeline stays short by default — a summary line per role, with the
 * detail behind a disclosure. A portfolio is not a CV dump.
 */
export function ExperienceTimeline() {
  const [open, setOpen] = useState<string | null>("ai4lyf");
  const reduced = useReducedMotion();

  return (
    <section id="experience" className="scroll-mt-24 py-24 lg:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title="Where the work was done."
          description="Three and a half years of professional AI engineering, an independent development period, and the internships that preceded them."
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <ol className="relative">
              {/* The spine. Stops at the last node rather than running past it. */}
              <span
                aria-hidden="true"
                className="absolute top-2 bottom-8 left-[0.3125rem] w-px bg-line"
              />

              {roles.map((role) => {
                const expanded = open === role.id;
                return (
                  <li key={role.id} className="relative pb-2 pl-8 last:pb-0">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-2 left-0 h-2.5 w-2.5 rounded-full ring-4 ring-canvas transition-colors duration-500",
                        role.current
                          ? "bg-linear-to-br from-accent to-violet"
                          : role.primary
                            ? "bg-ink"
                            : "bg-line-strong",
                      )}
                    />

                    <Reveal className="border-b border-line pb-7">
                      <button
                        type="button"
                        onClick={() => setOpen(expanded ? null : role.id)}
                        aria-expanded={expanded}
                        aria-controls={`role-${role.id}`}
                        className="group block w-full text-left"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                          <h3
                            className={cn(
                              "font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-accent-deep",
                              role.primary ? "text-xl sm:text-2xl" : "text-lg",
                            )}
                          >
                            {role.title}
                          </h3>
                          <span
                            data-numeric
                            className="font-mono text-[0.6875rem] tracking-[0.04em] whitespace-nowrap text-ink-faint"
                          >
                            {role.period}
                          </span>
                        </div>

                        <p className="mt-1.5 text-sm font-medium text-ink-soft">
                          {role.organisation}
                          {role.location ? (
                            <span className="text-ink-faint"> · {role.location}</span>
                          ) : null}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                          {role.summary}
                        </p>

                        <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.06em] text-ink-faint uppercase transition-colors group-hover:text-ink-muted">
                          {expanded ? "Hide detail" : "Show detail"}
                          <svg
                            viewBox="0 0 12 12"
                            fill="none"
                            aria-hidden="true"
                            className={cn(
                              "h-2.5 w-2.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                              expanded && "rotate-180",
                            )}
                          >
                            <path
                              d="M2.5 4.5 6 8l3.5-3.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded ? (
                          <motion.div
                            id={`role-${role.id}`}
                            key="detail"
                            initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            transition={transitions.fast}
                            className="overflow-hidden"
                          >
                            <ul className="mt-6 space-y-3 border-l border-line pl-5">
                              {role.points.map((point) => (
                                <li
                                  key={point}
                                  className="text-sm leading-relaxed text-ink-muted"
                                >
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="lg:col-span-4">
            <Reveal>
              <div className="surface-card p-6 shadow-soft sm:p-7">
                <p className="eyebrow text-ink-muted">Education</p>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                  {education.degree}
                </h3>
                <p className="mt-1.5 text-sm text-ink-soft">{education.institution}</p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-5">
                  <span
                    data-numeric
                    className="font-mono text-[0.6875rem] text-ink-faint"
                  >
                    {education.period}
                  </span>
                  <span className="text-sm font-medium text-ink">
                    CGPA <span data-numeric>{education.cgpa}</span>
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-4 rounded-[var(--radius-card)] border border-line bg-canvas-soft p-6 sm:p-7">
                <p className="eyebrow text-ink-muted">Continuous learning · AWS</p>
                <StaggerGroup as="ul" amount={0.05} className="mt-5 space-y-3">
                  {continuousLearning.map((item) => (
                    <StaggerItem
                      as="li"
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-ink-soft"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/60"
                      />
                      {item}
                    </StaggerItem>
                  ))}
                </StaggerGroup>
                <p className="mt-5 border-t border-line pt-4 text-xs text-ink-faint">
                  Learning plans and courses, not certifications.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
