import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A restrained browser chrome. Screenshots of a real deployment read as
 * evidence when they sit in a window and as decoration when they float in a
 * rounded rectangle, so everything that shows a live site gets one of these.
 */
export function BrowserFrame({
  url,
  children,
  className,
  tone = "light",
}: {
  url: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border shadow-lift sm:rounded-2xl",
        tone === "light" ? "border-line bg-white" : "border-white/12 bg-[#0d1220]",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 border-b px-3 py-2.5 sm:px-4",
          tone === "light" ? "border-line bg-canvas-soft" : "border-white/10 bg-white/5",
        )}
      >
        <div aria-hidden="true" className="flex gap-1.5">
          {["#ef8a83", "#f2c15c", "#78c98a"].map((color) => (
            <span
              key={color}
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <div
          className={cn(
            // min-w-0 so the URL can actually truncate. Without it a flex item
            // refuses to shrink below its own text, and a long host widens the
            // whole card past its grid column on a phone.
            "mx-auto min-w-0 max-w-[70%] truncate rounded-md px-3 py-1 font-mono text-[0.625rem] tracking-[0.02em]",
            tone === "light"
              ? "bg-white text-ink-faint ring-1 ring-line"
              : "bg-white/5 text-white/45 ring-1 ring-white/10",
          )}
        >
          {host}
        </div>
        <div aria-hidden="true" className="w-9" />
      </div>

      {children}
    </div>
  );
}

/** Phone chrome for the mobile captures on case studies. */
export function DeviceFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[2rem] border border-line bg-white p-2 shadow-float",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[1.5rem] bg-canvas-soft">
        <div
          aria-hidden="true"
          className="absolute top-2 left-1/2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-ink/85"
        />
        {children}
      </div>
    </div>
  );
}
