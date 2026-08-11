"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface CounterProps {
  to: number;
  suffix?: string;
  prefix?: string;
  /** Kept short — a number that takes two seconds to arrive is a distraction. */
  duration?: number;
  className?: string;
}

/**
 * Counts up once, when it first enters the viewport. Under reduced motion the
 * final value is rendered immediately.
 */
export function Counter({
  to,
  suffix = "",
  prefix = "",
  duration = 1.1,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(reduced ? to : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduced, to, duration]);

  return (
    <span ref={ref} data-numeric className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
