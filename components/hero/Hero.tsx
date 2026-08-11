import Link from "next/link";

import { person } from "@/data/site";
import { ArrowIcon, ArrowUpRightIcon, ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";
import { Magnetic } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";

/**
 * Opening statement.
 *
 * The headline is server-rendered text, not canvas content — it is the LCP
 * element and it has to be readable before any of the 3D work begins.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-18 sm:pt-32 lg:pt-36 lg:pb-24">
      {/* Atmosphere: one soft wash, one faint grid. Nothing else. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="grid-field absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_28%,black,transparent)] opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[42rem] w-[72rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.10),rgba(124,58,237,0.06),transparent)]" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-line bg-white/70 py-1.5 pr-4 pl-2.5 text-ink-muted backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                {person.availability}
              </p>
            </Reveal>

            <TextReveal
              as="h1"
              immediate
              delay={0.1}
              className="mt-7 text-display font-semibold text-ink"
              lines={["AI Engineer building", "intelligent systems &", "premium digital"]}
            />
            {/* Split so the final phrase can carry the gradient on its own line. */}
            <TextReveal
              as="p"
              immediate
              delay={0.355}
              className="text-display font-semibold"
              lines={["experiences."]}
              lineClassName="text-gradient"
            />

            <Reveal delay={0.5}>
              <p className="mt-7 max-w-lg text-lead text-ink-muted">
                {person.experienceYears} years of industry experience across machine
                learning, deep learning and software engineering — from data collection
                and model development through to the applications people actually use.
              </p>
            </Reveal>

            <Reveal delay={0.58}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <ButtonLink href="/#work" size="lg">
                    View My Work
                    <ArrowIcon />
                  </ButtonLink>
                </Magnetic>
                <Magnetic>
                  <ButtonLink href="/#contact" variant="secondary" size="lg">
                    Let&rsquo;s Work Together
                  </ButtonLink>
                </Magnetic>
              </div>
            </Reveal>

            <Reveal delay={0.66}>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 font-mono text-xs tracking-[0.04em] text-ink-muted">
                <a
                  href={person.resume}
                  download
                  className="group inline-flex items-center gap-2 transition-colors hover:text-ink"
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                  >
                    <path
                      d="M8 2.5v8m0 0L4.8 7.3M8 10.5l3.2-3.2M2.5 13h11"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Download Resume
                </a>
                <a
                  href={person.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                >
                  GitHub
                  <ArrowUpRightIcon className="h-3 w-3" />
                </a>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                >
                  LinkedIn
                  <ArrowUpRightIcon className="h-3 w-3" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-[32rem] lg:max-w-none">
              <div className="relative aspect-square w-full">
                <HeroVisual />
              </div>

              {/* Labels the object without pretending it is a diagram of anything. */}
              <p className="mt-2 text-center font-mono text-[0.625rem] tracking-[0.18em] text-ink-faint uppercase">
                Neural core · generated in real time
              </p>
            </div>
          </div>
        </div>
      </div>

      <Reveal delay={0.75} className="container-page mt-16 lg:mt-24">
        <Link
          href="/#ai-engineering"
          className="group inline-flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.16em] text-ink-faint uppercase transition-colors hover:text-ink-muted"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full border border-line transition-colors group-hover:border-line-strong">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
              <path
                d="M8 3v10m0 0L4.4 9.4M8 13l3.6-3.6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          Scroll
        </Link>
      </Reveal>
    </section>
  );
}
