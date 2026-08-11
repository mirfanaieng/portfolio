import type { Transition, Variants } from "motion/react";

/**
 * One motion vocabulary for the whole site.
 *
 * Three durations, one easing family. Everything animates transform and
 * opacity so the compositor can do the work; nothing animates layout
 * properties on scroll.
 */

export const duration = {
  fast: 0.28,
  normal: 0.55,
  slow: 0.9,
} as const;

/** Matches --ease-out-expo in globals.css. */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;
export const easeOutQuart = [0.25, 1, 0.5, 1] as const;
export const easeInOutQuint = [0.83, 0, 0.17, 1] as const;

export const transitions = {
  fast: { duration: duration.fast, ease: easeOutQuart },
  normal: { duration: duration.normal, ease: easeOutExpo },
  slow: { duration: duration.slow, ease: easeOutExpo },
  /** Reserved for direct manipulation — magnetic pull, tab indicators. */
  spring: { type: "spring", stiffness: 340, damping: 30, mass: 0.7 },
  press: { type: "spring", stiffness: 520, damping: 26 },
} satisfies Record<string, Transition>;

/** The default section entrance. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: transitions.normal },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.normal },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1, transition: transitions.normal },
};

/** A word or line sliding up out of a clipped box. */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: duration.slow, ease: easeOutExpo },
  },
};

export function stagger(amount = 0.07, delayChildren = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: amount, delayChildren },
    },
  };
}

/** Shared viewport config so reveals trigger at a consistent point. */
export const viewportOnce = { once: true, amount: 0.25, margin: "0px 0px -10% 0px" } as const;
