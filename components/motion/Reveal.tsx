"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

import { fadeUp, stagger, transitions, viewportOnce } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "header" | "figure";
}

/**
 * The standard scroll entrance. Under reduced motion the element is simply
 * present — no offset, no fade, no delay to sit through.
 */
export function Reveal({
  children,
  className,
  variants = fadeUp,
  delay = 0,
  as = "div",
}: RevealProps) {
  const reduced = useReducedMotion();
  const Component = motion[as];

  if (reduced) return <Component className={className}>{children}</Component>;

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={variants}
      transition={{ ...transitions.normal, delay }}
    >
      {children}
    </Component>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  amount?: number;
  delayChildren?: number;
  as?: "div" | "ul" | "ol" | "section";
}

export function StaggerGroup({
  children,
  className,
  amount = 0.07,
  delayChildren = 0,
  as = "div",
}: StaggerGroupProps) {
  const reduced = useReducedMotion();
  const Component = motion[as];

  if (reduced) return <Component className={className}>{children}</Component>;

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={stagger(amount, delayChildren)}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  variants = fadeUp,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  as?: "div" | "li" | "article";
}) {
  const reduced = useReducedMotion();
  const Component = motion[as];

  if (reduced) return <Component className={className}>{children}</Component>;

  return (
    <Component className={className} variants={variants}>
      {children}
    </Component>
  );
}
