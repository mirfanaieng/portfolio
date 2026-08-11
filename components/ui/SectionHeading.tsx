import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Right-hand slot on desktop — usually a link out of the section. */
  aside?: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** The heading level this section sits at in the document outline. */
  as?: "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  aside,
  align = "left",
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between",
        centered && "lg:flex-col lg:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto text-center")}>
        <Reveal>
          <p className="eyebrow flex items-center gap-2.5 text-ink-muted">
            <span
              aria-hidden="true"
              className={cn(
                "h-px w-6 bg-linear-to-r from-accent to-violet",
                centered && "hidden",
              )}
            />
            {eyebrow}
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <Tag className="mt-5 text-title font-semibold text-ink">{title}</Tag>
        </Reveal>

        {description ? (
          <Reveal delay={0.12}>
            <p className="mt-5 text-lead text-ink-muted">{description}</p>
          </Reveal>
        ) : null}
      </div>

      {aside ? (
        <Reveal delay={0.14} className="shrink-0">
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}
