"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { pipeline } from "@/data/ai-work";
import { transitions } from "@/lib/motion";

/**
 * The machine-learning lifecycle as it was actually worked, stage by stage.
 *
 * Presented as a tablist rather than a decorative diagram: every stage is a
 * real control, reachable by keyboard, and the panel underneath describes work
 * that was genuinely done at that stage.
 */
export function AIPipeline() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const current = pipeline[active];

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = pipeline.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = active === last ? 0 : active + 1;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = active === 0 ? last : active - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  const progress = pipeline.length > 1 ? active / (pipeline.length - 1) : 0;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Machine learning lifecycle"
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        className="relative"
      >
        {/* The connector. Drawn behind the nodes and clipped to the row so it
            never extends past the first or last stage. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-5 right-0 left-0 hidden lg:block"
        >
          <div className="mx-auto h-px w-[calc(100%-6rem)] bg-line-strong/70" />
          <motion.div
            className="mx-auto -mt-px h-px origin-left bg-linear-to-r from-accent via-violet to-cyan"
            style={{ width: "calc(100% - 6rem)" }}
            animate={{ scaleX: progress }}
            initial={{ scaleX: 0 }}
            transition={reduced ? { duration: 0 } : transitions.normal}
          />
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-0">
          {pipeline.map((stage, i) => {
            const selected = i === active;
            const passed = i < active;
            return (
              <button
                key={stage.id}
                ref={(el) => {
                  tabsRef.current[i] = el;
                }}
                role="tab"
                id={`pipeline-tab-${stage.id}`}
                aria-selected={selected}
                aria-controls="pipeline-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className="group relative flex flex-col items-center gap-3 text-center focus-visible:outline-none lg:px-2"
              >
                <span
                  className={cn(
                    "relative z-10 grid h-10 w-10 place-items-center rounded-full border font-mono text-[0.6875rem] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    "group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2",
                    selected
                      ? "scale-110 border-transparent bg-ink text-white shadow-soft"
                      : passed
                        ? "border-accent/35 bg-accent-soft text-accent-deep"
                        : "border-line bg-canvas text-ink-faint group-hover:border-line-strong group-hover:text-ink-muted",
                  )}
                >
                  {stage.index}
                </span>
                <span
                  className={cn(
                    "text-[0.8125rem] leading-tight font-medium tracking-tight transition-colors duration-300",
                    selected ? "text-ink" : "text-ink-muted group-hover:text-ink-soft",
                  )}
                >
                  {stage.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id="pipeline-panel"
        aria-labelledby={`pipeline-tab-${current.id}`}
        className="mt-10 lg:mt-12"
      >
        <div className="surface-card overflow-hidden bg-white/70 shadow-soft backdrop-blur-sm">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={reduced ? { duration: 0.12 } : transitions.fast}
              className="grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-5">
                <p className="eyebrow text-accent-deep">
                  Stage {current.index} · {current.label}
                </p>
                <h3 className="mt-4 text-heading font-semibold text-ink">
                  {current.headline}
                </h3>
              </div>

              <div className="lg:col-span-7">
                <p className="text-lead text-ink-muted">{current.body}</p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {current.markers.map((marker) => (
                    <li
                      key={marker}
                      className="rounded-full border border-line bg-canvas-soft px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.03em] text-ink-soft"
                    >
                      {marker}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
