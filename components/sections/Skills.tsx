"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { transitions } from "@/lib/motion";

const PREVIEW = 5;

/**
 * Skills as expandable groups.
 *
 * No proficiency bars: there is no measurement behind "Python 94%", and a
 * number invented to look precise is worse than no number. What each group is
 * used for is more informative than how full a bar is.
 */
export function Skills() {
  const [open, setOpen] = useState<string | null>(skillGroups[0].id);
  const reduced = useReducedMotion();

  return (
    <section id="skills" className="scroll-mt-24 py-24 lg:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Technical Stack"
          title={
            <>
              The tools, and what they are{" "}
              <span className="text-gradient">actually for</span>.
            </>
          }
          description="Grouped by the job they do rather than listed as a wall of logos. Open a group to see the full set."
        />

        <StaggerGroup
          as="ul"
          amount={0.05}
          // items-start so an opened group grows on its own instead of
          // stretching every card in its row to match.
          className="mt-14 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => {
            const expanded = open === group.id;
            const visible = expanded ? group.items : group.items.slice(0, PREVIEW);
            const hidden = group.items.length - PREVIEW;

            return (
              <StaggerItem as="li" key={group.id}>
                <div
                  className={cn(
                    "surface-card overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    expanded
                      ? "border-line-strong shadow-soft"
                      : "hover:border-line-strong hover:shadow-soft",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(expanded ? null : group.id)}
                    aria-expanded={expanded}
                    aria-controls={`skills-${group.id}`}
                    className="flex w-full items-center justify-between gap-4 px-6 pt-6 pb-4 text-left"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-semibold tracking-tight text-ink">
                        {group.title}
                      </span>
                      <span
                        data-numeric
                        className="font-mono text-[0.6875rem] text-ink-faint"
                      >
                        {group.items.length}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-ink-muted transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        expanded && "rotate-45 border-ink bg-ink text-white",
                      )}
                    >
                      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
                        <path
                          d="M6 1.5v9M1.5 6h9"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>

                  <div id={`skills-${group.id}`} className="px-6 pb-6">
                    <AnimatePresence initial={false}>
                      {expanded ? (
                        <motion.p
                          key="context"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={transitions.fast}
                          className="overflow-hidden text-sm leading-relaxed text-ink-muted"
                        >
                          <span className="block pb-4">{group.context}</span>
                        </motion.p>
                      ) : null}
                    </AnimatePresence>

                    <ul className="flex flex-wrap gap-1.5">
                      {visible.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-line bg-canvas-soft px-2.5 py-1 font-mono text-[0.6875rem] tracking-[0.02em] text-ink-soft"
                        >
                          {item}
                        </li>
                      ))}
                      {!expanded && hidden > 0 ? (
                        <li className="rounded-full px-2.5 py-1 font-mono text-[0.6875rem] text-ink-faint">
                          +{hidden}
                        </li>
                      ) : null}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
