"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { navLinks, person } from "@/data/site";
import { ArrowIcon } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/MagneticButton";
import { transitions } from "@/lib/motion";

export function Navigation() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();

  useEffect(() => {
    return scrollY.on("change", (value) => setCompact(value > 24));
  }, [scrollY]);

  // A menu that survives a resize into desktop layout leaves the page locked.
  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          compact ? "py-2.5" : "py-4 sm:py-5",
        )}
      >
        <div className="container-page">
          <div
            className={cn(
              "flex items-center justify-between gap-4 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              compact
                ? "border border-line bg-white/78 py-2 pr-2 pl-4 shadow-soft backdrop-blur-xl sm:pl-5"
                : "border border-transparent py-2 pr-2 pl-0",
            )}
          >
            <Link
              href="/"
              className="group flex items-center gap-2.5"
              aria-label={`${person.name} — home`}
            >
              <span
                aria-hidden="true"
                className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-mono text-[0.6875rem] font-semibold tracking-tight text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6"
              >
                MI
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[0.9375rem] font-semibold tracking-tight whitespace-nowrap text-ink">
                  {person.name}
                </span>
                <span className="mt-1 hidden font-mono text-[0.625rem] tracking-[0.1em] text-ink-faint uppercase sm:block">
                  {person.roleLine}
                </span>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative rounded-full px-3.5 py-2 text-sm text-ink-soft transition-colors duration-300 hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {/* Wrapped rather than given a `hidden` class of its own:
                  Magnetic always applies inline-flex, and two display
                  utilities on one element is a coin toss. */}
              <div className="hidden md:block">
                <Magnetic>
                  <Link
                    href="/#contact"
                    className="group inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4.5 text-sm font-medium whitespace-nowrap text-white transition-colors duration-300 hover:bg-[#1b2740]"
                  >
                    Let&rsquo;s Work Together
                    <ArrowIcon />
                  </Link>
                </Magnetic>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white/70 backdrop-blur lg:hidden"
              >
                <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
                <span aria-hidden="true" className="flex h-3 w-4 flex-col justify-between">
                  <motion.span
                    className="h-px w-full origin-center bg-ink"
                    animate={menuOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
                    transition={reduced ? { duration: 0 } : transitions.fast}
                  />
                  <motion.span
                    className="h-px w-full bg-ink"
                    animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                    transition={reduced ? { duration: 0 } : transitions.fast}
                  />
                  <motion.span
                    className="h-px w-full origin-center bg-ink"
                    animate={menuOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
                    transition={reduced ? { duration: 0 } : transitions.fast}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 bg-white/96 backdrop-blur-xl lg:hidden"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={transitions.fast}
          >
            <nav
              aria-label="Mobile"
              className="container-page flex h-full flex-col justify-center gap-1 pt-20 pb-16"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, ...transitions.normal }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-4 border-b border-line py-5 text-3xl font-semibold tracking-tight text-ink"
                  >
                    <span className="font-mono text-xs text-ink-faint">
                      0{i + 1}
                    </span>
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, ...transitions.normal }}
                className="mt-10 flex flex-col gap-3"
              >
                <Link
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-ink px-7 font-medium text-white"
                >
                  Let&rsquo;s Work Together
                  <ArrowIcon />
                </Link>
                <a
                  href={`mailto:${person.email}`}
                  className="text-center font-mono text-xs tracking-[0.06em] text-ink-muted"
                >
                  {person.email}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
