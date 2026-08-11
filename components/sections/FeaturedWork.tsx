import Link from "next/link";

import { featuredProjects } from "@/data/projects";
import { ArrowIcon } from "@/components/ui/Button";
import { ProjectShowcase } from "@/components/work/ProjectShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedWork() {
  return (
    <section id="work" className="scroll-mt-24 py-24 lg:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              Products built end to end — designed, engineered and{" "}
              <span className="text-gradient">deployed</span>.
            </>
          }
          description="Six applications built and shipped independently. Each one is live, each one is open source, and every feature described is in the running build."
          aside={
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent-deep"
            >
              All projects
              <ArrowIcon />
            </Link>
          }
        />

        <div className="mt-16 flex flex-col gap-24 lg:mt-24 lg:gap-32">
          {featuredProjects.map((project, i) => (
            <ProjectShowcase
              key={project.slug}
              project={project}
              reversed={i % 2 === 1}
              priority={i === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
