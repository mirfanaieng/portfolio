import { capabilities } from "@/data/site";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";

/**
 * Six words under the hero, revealed in sequence and then still.
 * Not a marquee — the point is to be read once, not to keep moving.
 */
export function CapabilityStrip() {
  return (
    <section aria-label="Capabilities" className="border-y border-line bg-canvas-soft">
      <div className="container-page">
        <StaggerGroup
          as="ul"
          amount={0.06}
          className="grid grid-cols-2 gap-x-6 gap-y-4 py-8 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between lg:py-7"
        >
          {capabilities.map((capability, i) => (
            <StaggerItem
              as="li"
              key={capability}
              className="flex items-center gap-2.5 lg:gap-3"
            >
              <span
                aria-hidden="true"
                className="font-mono text-[0.625rem] text-ink-faint tabular-nums"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium tracking-tight text-ink-soft">
                {capability}
              </span>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
