"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { processSteps } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";

/**
 * Four steps joined by a line that draws itself as the section scrolls
 * through. The line is decorative — the steps read in order without it.
 */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.65"],
  });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-24 lg:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="How I Work"
          title="Four steps, in this order, every time."
        />

        <div ref={ref} className="relative mt-16">
          {/* Desktop connector */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-0 left-0 hidden lg:block"
          >
            <div className="h-px w-full bg-line" />
            <motion.div
              className="-mt-px h-px w-full origin-left bg-linear-to-r from-accent via-violet to-cyan"
              style={reduced ? { scaleX: 1 } : { scaleX: progress }}
            />
          </div>

          {/* Mobile connector */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[1.4375rem] w-px bg-line lg:hidden"
          >
            <motion.div
              className="h-full w-px origin-top bg-linear-to-b from-accent via-violet to-cyan"
              style={reduced ? { scaleY: 1 } : { scaleY: progress }}
            />
          </div>

          <StaggerGroup
            as="ol"
            amount={0.09}
            className="relative grid gap-10 lg:grid-cols-4 lg:gap-8"
          >
            {processSteps.map((step) => (
              <StaggerItem
                as="li"
                key={step.index}
                className="flex gap-5 lg:block"
              >
                <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-canvas font-mono text-xs text-ink">
                  {step.index}
                </span>
                <div className="lg:mt-6 lg:pr-6">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {step.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
