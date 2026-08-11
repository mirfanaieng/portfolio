"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { duration, easeOutExpo } from "@/lib/motion";

/** Restricted to the tags this is actually used with, so `children` stays typed. */
type Tag = "h1" | "h2" | "h3" | "p" | "div";

interface TextRevealProps {
  /** Each entry becomes one masked line. */
  lines: string[];
  className?: string;
  lineClassName?: string;
  as?: Tag;
  delay?: number;
  /** Reveal on mount instead of on scroll — used in page headers. */
  immediate?: boolean;
}

/**
 * Line-level masked reveal.
 *
 * Deliberately per line rather than per word: animating every word turns a
 * headline into a slot machine, and the line is the unit a reader takes in.
 *
 * Visibility is driven by an explicit useInView on the heading itself rather
 * than whileInView on each masked line. Per-line observers on elements that
 * are clipped by an overflow-hidden parent are not reliably reported as
 * intersecting, which left headings stuck in their hidden position.
 */
export function TextReveal({
  lines,
  className,
  lineClassName,
  as = "h2",
  delay = 0,
  immediate = false,
}: TextRevealProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const visible = immediate || inView;

  const content: ReactNode = reduced
    ? lines.map((line) => (
        <span key={line} className={cn("block", lineClassName)}>
          {line}
        </span>
      ))
    : lines.map((line, i) => (
        <span key={line} className="mask-line block">
          <motion.span
            className={cn("block", lineClassName)}
            initial={{ y: "108%" }}
            animate={visible ? { y: "0%" } : { y: "108%" }}
            transition={{
              duration: duration.slow,
              ease: easeOutExpo,
              delay: visible ? delay + i * 0.085 : 0,
            }}
          >
            {line}
          </motion.span>
        </span>
      ));

  // Written out rather than composed through createElement: passing a ref into
  // a function call is exactly what the refs lint rule exists to catch, and the
  // set of tags this supports is small enough to spell out.
  switch (as) {
    case "h1":
      return (
        <h1 ref={ref as React.RefObject<HTMLHeadingElement>} className={className}>
          {content}
        </h1>
      );
    case "h3":
      return (
        <h3 ref={ref as React.RefObject<HTMLHeadingElement>} className={className}>
          {content}
        </h3>
      );
    case "p":
      return (
        <p ref={ref as React.RefObject<HTMLParagraphElement>} className={className}>
          {content}
        </p>
      );
    case "div":
      return (
        <div ref={ref as React.RefObject<HTMLDivElement>} className={className}>
          {content}
        </div>
      );
    default:
      return (
        <h2 ref={ref as React.RefObject<HTMLHeadingElement>} className={className}>
          {content}
        </h2>
      );
  }
}
