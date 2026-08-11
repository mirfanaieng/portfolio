import { person } from "@/data/site";
import { ArrowUpRightIcon } from "@/components/ui/Button";
import { ContactForm } from "./ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";

const channels = [
  { label: "Email", value: person.email, href: `mailto:${person.email}`, external: false },
  { label: "LinkedIn", value: "muhammad-irfan", href: person.linkedin, external: true },
  { label: "GitHub", value: person.githubHandle, href: person.github, external: true },
  { label: "Phone", value: person.phoneDisplay, href: `tel:${person.phone}`, external: false },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-line py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-b from-white via-canvas-soft to-white" />
        <div className="absolute -bottom-56 left-1/2 h-[46rem] w-[72rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.12),rgba(124,58,237,0.07),transparent)]" />
        <div className="grid-field absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_50%_at_50%_100%,black,transparent)]" />
      </div>

      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow flex items-center gap-2.5 text-ink-muted">
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-linear-to-r from-accent to-violet"
                />
                Contact
              </p>
            </Reveal>

            <TextReveal
              as="h2"
              className="mt-6 text-title font-semibold text-ink"
              lines={["Have an idea", "worth building?"]}
            />

            <Reveal delay={0.14}>
              <p className="mt-6 max-w-md text-lead text-ink-muted">
                Let&rsquo;s turn it into a high-quality digital product. Tell me what
                you have in mind and I&rsquo;ll come back with how I&rsquo;d approach
                it.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-10 divide-y divide-line border-t border-line">
                {channels.map((channel) => (
                  <div
                    key={channel.label}
                    className="flex items-center justify-between gap-6 py-4"
                  >
                    <dt className="font-mono text-[0.6875rem] tracking-[0.08em] text-ink-faint uppercase">
                      {channel.label}
                    </dt>
                    <dd>
                      <a
                        href={channel.href}
                        {...(channel.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent-deep"
                      >
                        {channel.value}
                        {channel.external ? (
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        ) : null}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.26}>
              <p className="mt-8 text-sm text-ink-muted">
                Based in {person.shortLocation} · {person.availability}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="surface-card bg-white/85 p-6 shadow-soft backdrop-blur-sm sm:p-9">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
