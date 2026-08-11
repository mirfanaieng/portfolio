"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { useCoarsePointer, usePrefersReducedMotion } from "@/lib/hooks";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  /** 0–1. Above about 0.4 the element stops feeling attached to the cursor. */
  strength?: number;
}

/**
 * Pulls its child a few pixels toward the pointer.
 *
 * Inert on coarse pointers and under reduced motion — in both cases it renders
 * a plain wrapper so nothing downstream has to know the difference.
 */
export function Magnetic({ children, className, strength = 0.28 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.6 });

  const coarse = useCoarsePointer();
  const reduced = usePrefersReducedMotion();
  const disabled = coarse || reduced;

  if (disabled) {
    return <div className={cn("inline-flex", className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={cn("inline-flex", className)}
      style={{ x: springX, y: springY }}
      onPointerMove={(event) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
        y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
