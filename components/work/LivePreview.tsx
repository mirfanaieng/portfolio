"use client";

import Image from "next/image";
import { useState } from "react";

import { BrowserFrame } from "./BrowserFrame";
import { ArrowUpRightIcon } from "@/components/ui/Button";

/**
 * The deployed project, running inside the case study.
 *
 * The iframe is not mounted until it is asked for. Six live Next.js apps
 * loading behind a page that has its own WebGL scene would be indefensible,
 * and a screenshot with a clear affordance costs nothing until someone wants
 * the real thing.
 */
export function LivePreview({
  url,
  poster,
  title,
}: {
  url: string;
  poster: string;
  title: string;
}) {
  const [live, setLive] = useState(false);

  return (
    <figure>
      <BrowserFrame url={url}>
        <div className="relative aspect-16/10 w-full bg-canvas-soft sm:aspect-16/9">
          {live ? (
            <iframe
              src={url}
              title={`${title} — live deployment`}
              loading="lazy"
              className="absolute inset-0 h-full w-full border-0"
              sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
              referrerPolicy="no-referrer"
            />
          ) : (
            <>
              <Image
                src={poster}
                alt={`${title} — screenshot of the live deployment`}
                fill
                sizes="(min-width: 1280px) 1100px, (min-width: 768px) 90vw, 100vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 grid place-items-center bg-ink/25 backdrop-blur-[1px]">
                <button
                  type="button"
                  onClick={() => setLive(true)}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white/95 px-6 py-3.5 text-sm font-medium text-ink shadow-float transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-6 w-6 place-items-center rounded-full bg-ink text-white"
                  >
                    <svg viewBox="0 0 12 12" className="h-3 w-3 fill-current">
                      <path d="M4 2.6 9.2 6 4 9.4z" />
                    </svg>
                  </span>
                  Load the live site here
                </button>
              </div>
            </>
          )}
        </div>
      </BrowserFrame>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-faint">
        <span>
          {live
            ? "Running live from its own deployment."
            : "Screenshot of the live deployment."}
        </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 font-mono tracking-[0.02em] transition-colors hover:text-ink"
        >
          Open in a new tab
          <ArrowUpRightIcon className="h-3 w-3" />
        </a>
      </figcaption>
    </figure>
  );
}
