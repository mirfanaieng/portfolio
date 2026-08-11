"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

import { useCoarsePointer, usePrefersReducedMotion } from "@/lib/hooks";

/**
 * A single soft dot that trails the pointer, plus a contextual label.
 *
 * Any element can drive it with `data-cursor="view|open|explore"`. It never
 * replaces the system cursor — the real one stays visible, so nothing about
 * clicking becomes a guess.
 *
 * Off entirely on touch devices and under reduced motion.
 */
export function Cursor() {
  const coarse = useCoarsePointer();
  const reduced = usePrefersReducedMotion();
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 480, damping: 40, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 480, damping: 40, mass: 0.35 });

  const disabled = coarse || reduced;

  useEffect(() => {
    if (disabled) return;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = (event.target as Element | null)?.closest?.("[data-cursor]");
      setLabel(target?.getAttribute("data-cursor") ?? null);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [disabled, x, y]);

  if (disabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] hidden lg:block"
      style={{ x: springX, y: springY }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        animate={
          label
            ? { width: 76, height: 76, backgroundColor: "rgba(15,23,42,0.92)" }
            : { width: 13, height: 13, backgroundColor: "rgba(37,99,235,0.28)" }
        }
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
      >
        {label ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono text-[0.5625rem] tracking-[0.14em] text-white uppercase"
          >
            {label}
          </motion.span>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
