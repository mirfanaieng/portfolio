import type { Metadata } from "next";

import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/MagneticButton";
import { NeuralFallback } from "@/components/hero/NeuralFallback";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-field absolute inset-0 opacity-50 [mask-image:radial-gradient(60%_60%_at_50%_45%,black,transparent)]" />
        <div className="absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 opacity-30">
          <NeuralFallback />
        </div>
      </div>

      <div className="container-page text-center">
        <p
          data-numeric
          className="inline-flex rounded-full border border-line bg-white/80 px-4 py-1.5 font-mono text-xs tracking-[0.28em] text-ink-muted backdrop-blur"
        >
          404
        </p>
        <h1 className="mt-8 text-title font-semibold text-ink">
          This page doesn&rsquo;t exist.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lead text-ink-muted">
          The link may be out of date, or the page may have moved.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <ButtonLink href="/" size="lg">
              Back to Home
              <ArrowIcon />
            </ButtonLink>
          </Magnetic>
          <Magnetic>
            <ButtonLink href="/work" variant="secondary" size="lg">
              See the work
            </ButtonLink>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
