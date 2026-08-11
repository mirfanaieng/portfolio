import { cn } from "@/lib/utils";

/** Small technology / category chip. Neutral by default so a row of them
 *  reads as one texture rather than a set of competing colours. */
export function Tag({
  children,
  className,
  tone = "neutral",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "neutral" | "accent";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] tracking-[0.04em] whitespace-nowrap",
        tone === "neutral"
          ? "border-line bg-canvas-soft text-ink-muted"
          : "border-accent/20 bg-accent-soft text-accent-deep",
        className,
      )}
    >
      {children}
    </span>
  );
}
