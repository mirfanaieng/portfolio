import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SITE_URL } from "@/data/site";
import {
  getNextProject,
  getProject,
  projects,
  type Detail,
  type Project,
} from "@/data/projects";
import { ArrowIcon, ArrowUpRightIcon, ButtonLink } from "@/components/ui/Button";
import { DeviceFrame } from "@/components/work/BrowserFrame";
import { LivePreview } from "@/components/work/LivePreview";
import { Magnetic } from "@/components/ui/MagneticButton";
import { PackagingExperience } from "@/components/work/PackagingExperience";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const url = `${SITE_URL}/work/${project.slug}`;

  return {
    title: project.metaTitle,
    description: project.metaDescription,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      url,
      title: `${project.metaTitle} | Muhammad Irfan`,
      description: project.metaDescription,
      images: [{ url: project.desktopShot, width: 1440, height: 813, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.metaTitle} | Muhammad Irfan`,
      description: project.metaDescription,
      images: [project.desktopShot],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  return (
    <article>
      <CaseHero project={project} />

      {/* ── The running product ─────────────────────────────────────────── */}
      <section className="container-page -mt-4 pb-20 lg:pb-28">
        <Reveal>
          <LivePreview
            url={project.liveUrl}
            poster={project.desktopShot}
            title={project.title}
          />
        </Reveal>
      </section>

      {/* ── Overview / objective / opportunity ──────────────────────────── */}
      <section className="border-y border-line bg-canvas-soft py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Block label="Overview">
              <p className="text-lead text-ink-soft">{project.overview}</p>
            </Block>

            <div className="mt-12">
              <Block label="Objective">
                <p className="text-lead text-ink-muted">{project.objective}</p>
              </Block>
            </div>

            <div className="mt-12">
              <Block label="Problem and opportunity">
                <p className="text-lead text-ink-muted">{project.opportunity}</p>
              </Block>
            </div>

            <div className="mt-12">
              <Block label="Solution">
                <p className="text-lead text-ink-muted">{project.solution}</p>
              </Block>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="surface-card overflow-hidden shadow-soft lg:sticky lg:top-28">
                <p className="border-b border-line bg-white px-6 py-4 eyebrow text-ink-muted">
                  Technology
                </p>
                <dl className="divide-y divide-line bg-white">
                  {project.stack.map((group) => (
                    <div key={group.group} className="px-6 py-5">
                      <dt className="font-mono text-[0.6875rem] tracking-[0.08em] text-ink-faint uppercase">
                        {group.group}
                      </dt>
                      <dd className="mt-2.5 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-line bg-canvas-soft px-2.5 py-1 font-mono text-[0.6875rem] text-ink-soft"
                          >
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-col gap-3 border-t border-line bg-white px-6 py-5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between gap-2 text-sm font-medium text-ink transition-colors hover:text-accent-deep"
                  >
                    View live demo
                    <ArrowUpRightIcon />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between gap-2 text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    View source
                    <ArrowUpRightIcon />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Key features ────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="container-page">
          <Block label="Key features">
            <h2 className="text-title font-semibold text-ink">
              What is actually in the build.
            </h2>
          </Block>

          <StaggerGroup as="ul" className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {project.features.map((feature, i) => (
              <StaggerItem as="li" key={feature.title} className="bg-canvas">
                <div className="h-full p-7 lg:p-8">
                  <span
                    data-numeric
                    className="font-mono text-[0.6875rem] text-ink-faint"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {feature.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ── The interactive piece ───────────────────────────────────────── */}
      <section className="border-y border-line bg-canvas-soft py-20 lg:py-28">
        <div className="container-page">
          <Block label={project.slug === "packaging" ? "Try it" : "On a phone"}>
            <h2 className="text-title font-semibold text-ink">
              {project.slug === "packaging"
                ? "The box, rebuilt here."
                : "Designed for the small screen too."}
            </h2>
          </Block>

          <div className="mt-12">
            {project.slug === "packaging" ? (
              <Reveal>
                <PackagingExperience mobileShot={project.mobileShot} />
              </Reveal>
            ) : (
              <Reveal>
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div className="lg:col-span-5">
                    <DeviceFrame className="mx-auto max-w-[17rem]">
                      <div className="relative aspect-[390/844] w-full">
                        <Image
                          src={project.mobileShot}
                          alt={`${project.title} running on a phone`}
                          fill
                          sizes="272px"
                          className="object-cover object-top"
                        />
                      </div>
                    </DeviceFrame>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-lead text-ink-muted">
                      Captured from the live deployment at 390 × 844. The mobile
                      layout is composed rather than scaled down — navigation,
                      density and the primary action are all decided again for the
                      narrow viewport.
                    </p>
                    <div className="mt-8">
                      <Magnetic>
                        <ButtonLink href={project.liveUrl} external variant="secondary">
                          Open the live site
                          <ArrowUpRightIcon />
                        </ButtonLink>
                      </Magnetic>
                    </div>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* ── Design and technical detail ─────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-16">
          <DetailColumn label="UX and interface decisions" items={project.design} />
          <DetailColumn label="Technical approach" items={project.technical} />
        </div>
      </section>

      {/* ── Challenges ──────────────────────────────────────────────────── */}
      <section className="border-t border-line bg-canvas-soft py-20 lg:py-28">
        <div className="container-page">
          <Block label="Challenges">
            <h2 className="text-title font-semibold text-ink">
              The parts that needed a second attempt.
            </h2>
          </Block>

          <StaggerGroup as="ul" className="mt-12 grid gap-6 md:grid-cols-2">
            {project.challenges.map((challenge) => (
              <StaggerItem as="li" key={challenge.title}>
                <div className="surface-card h-full bg-white p-7">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {challenge.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {challenge.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <NextProject next={next} />
    </article>
  );
}

/* ── Pieces ─────────────────────────────────────────────────────────────── */

function CaseHero({ project }: { project: Project }) {
  return (
    <header className="relative overflow-hidden pt-32 pb-14 sm:pt-36 lg:pt-40 lg:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-field absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-48 left-1/2 h-[38rem] w-[68rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.1),rgba(124,58,237,0.06),transparent)]" />
      </div>

      <div className="container-page">
        <Reveal>
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.1em] text-ink-muted uppercase transition-colors hover:text-ink"
          >
            <ArrowIcon className="rotate-180 group-hover:-translate-x-0.5" />
            All work
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span data-numeric className="font-mono text-sm text-ink-faint">
                  {project.index}
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
                <span className="eyebrow text-ink-muted">{project.category}</span>
                <span className="rounded-full border border-accent/20 bg-accent-soft px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.06em] text-accent-deep uppercase">
                  {project.status}
                </span>
              </div>
            </Reveal>

            <TextReveal
              as="h1"
              immediate
              delay={0.08}
              className="mt-6 text-display font-semibold text-ink"
              lines={[project.title]}
            />

            <Reveal delay={0.2}>
              <p className="mt-6 max-w-2xl text-lead text-ink-muted">
                {project.summary}
              </p>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <ButtonLink href={project.liveUrl} external>
                    View Live Demo
                    <ArrowUpRightIcon />
                  </ButtonLink>
                </Magnetic>
                <Magnetic>
                  <ButtonLink href={project.githubUrl} external variant="secondary">
                    View Source
                    <ArrowUpRightIcon />
                  </ButtonLink>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={0.14}>
              <dl className="divide-y divide-line border-t border-line">
                <div className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="font-mono text-[0.6875rem] tracking-[0.06em] text-ink-faint uppercase">
                    Built for
                  </dt>
                  <dd className="text-right text-sm font-medium text-ink">
                    {project.subject}
                  </dd>
                </div>
                {project.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-6 py-3.5"
                  >
                    <dt className="font-mono text-[0.6875rem] tracking-[0.06em] text-ink-faint uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-right text-sm font-medium text-ink">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </header>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Reveal>
        <p className="eyebrow flex items-center gap-2.5 text-ink-muted">
          <span
            aria-hidden="true"
            className="h-px w-6 bg-linear-to-r from-accent to-violet"
          />
          {label}
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <div className="mt-5">{children}</div>
      </Reveal>
    </div>
  );
}

function DetailColumn({ label, items }: { label: string; items: Detail[] }) {
  return (
    <div>
      <Block label={label}>
        <span className="sr-only">{label}</span>
      </Block>
      <StaggerGroup as="ul" className="mt-2 divide-y divide-line border-t border-line">
        {items.map((item) => (
          <StaggerItem as="li" key={item.title} className="py-7">
            <h3 className="text-base font-semibold tracking-tight text-ink">
              {item.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{item.body}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}

function NextProject({ next }: { next: Project }) {
  return (
    <section className="border-t border-line">
      <Link
        href={`/work/${next.slug}`}
        className="group block py-16 transition-colors duration-500 hover:bg-canvas-soft lg:py-20"
      >
        <div className="container-page flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow text-ink-muted">Next project</p>
            <p className="mt-4 text-title font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-accent-deep">
              {next.title}
            </p>
            <p className="mt-2 font-mono text-xs tracking-[0.04em] text-ink-faint">
              {next.subject} · {next.status}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative hidden h-24 w-40 shrink-0 overflow-hidden rounded-xl border border-line sm:block">
              <Image
                src={next.desktopShot}
                alt=""
                fill
                sizes="160px"
                className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
            <span
              aria-hidden="true"
              className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line text-ink transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-ink group-hover:bg-ink group-hover:text-white"
            >
              <ArrowIcon className="h-5 w-5" />
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}
