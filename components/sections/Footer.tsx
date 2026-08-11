import Link from "next/link";

import { navLinks, person } from "@/data/site";
import { ArrowUpRightIcon } from "@/components/ui/Button";

const disciplines = ["AI", "Software", "Web", "Automation", "3D"];

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="container-page py-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-lg font-semibold tracking-tight text-ink">
              {person.name}
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">{person.roleLine}</p>
            <ul className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1">
              {disciplines.map((item, i) => (
                <li
                  key={item}
                  className="font-mono text-[0.6875rem] tracking-[0.06em] text-ink-faint"
                >
                  {item}
                  {i < disciplines.length - 1 ? (
                    <span aria-hidden="true" className="ml-2">
                      ·
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-ink-muted transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            {[
              { label: "GitHub", href: person.github },
              { label: "LinkedIn", href: person.linkedin },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            ))}
            <a
              href={`mailto:${person.email}`}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              Email
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.6875rem] tracking-[0.04em] text-ink-faint">
            © {new Date().getFullYear()} {person.name}
          </p>
          <p className="font-mono text-[0.6875rem] tracking-[0.04em] text-ink-faint">
            Built with Next.js, Three.js and Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
