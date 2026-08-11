"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { person } from "@/data/site";
import { ArrowIcon, Button } from "@/components/ui/Button";
import { transitions } from "@/lib/motion";

/**
 * No backend is configured, so this composes a structured email and hands it
 * to the visitor's mail client. It never claims to have sent anything — the
 * confirmation says exactly what happened and offers the address as a fallback
 * in case no mail client picked the link up.
 *
 * To make it send server-side later, replace `handleSubmit` with a POST to a
 * route handler; the field names are already the payload shape.
 */

type Fields = {
  name: string;
  email: string;
  company: string;
  brief: string;
  budget: string;
};

const empty: Fields = { name: "", email: "", company: "", brief: "", budget: "" };

const fieldClass =
  "w-full rounded-xl border border-line bg-canvas px-4 py-3 text-[0.9375rem] text-ink " +
  "placeholder:text-ink-faint transition-colors duration-300 " +
  "hover:border-line-strong focus:border-accent focus:outline-none";

export function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [handedOff, setHandedOff] = useState(false);
  const reduced = useReducedMotion();

  const set = (key: keyof Fields) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((prev) => ({ ...prev, [key]: event.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const next: Partial<Record<keyof Fields, string>> = {};
    if (!values.name.trim()) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Please add a valid email address.";
    if (values.brief.trim().length < 10) next.brief = "A sentence or two is enough to start.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.company ? `Project / company: ${values.company}` : null,
      values.budget ? `Budget / timeline: ${values.budget}` : null,
      "",
      "What I'm looking to build:",
      values.brief,
    ]
      .filter(Boolean)
      .join("\n");

    const href = `mailto:${person.email}?subject=${encodeURIComponent(
      `Project enquiry — ${values.name}`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setHandedOff(true);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Name"
          required
          value={values.name}
          onChange={set("name")}
          error={errors.name}
          placeholder="Your name"
          autoComplete="name"
        />
        <Field
          id="email"
          label="Email"
          required
          type="email"
          value={values.email}
          onChange={set("email")}
          error={errors.email}
          placeholder="you@company.com"
          autoComplete="email"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="company"
          label="Project or company"
          value={values.company}
          onChange={set("company")}
          placeholder="Optional"
          autoComplete="organization"
        />
        <Field
          id="budget"
          label="Budget or timeline"
          value={values.budget}
          onChange={set("budget")}
          placeholder="Optional"
        />
      </div>

      <div>
        <label
          htmlFor="brief"
          className="mb-2 block font-mono text-[0.6875rem] tracking-[0.08em] text-ink-muted uppercase"
        >
          What are you looking to build?{" "}
          <span className="text-accent" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="brief"
          name="brief"
          rows={5}
          required
          value={values.brief}
          onChange={set("brief")}
          aria-invalid={Boolean(errors.brief)}
          aria-describedby={errors.brief ? "brief-error" : undefined}
          placeholder="The problem, the users, and roughly where it needs to get to."
          className={cn(fieldClass, "resize-y", errors.brief && "border-red-400")}
        />
        {errors.brief ? (
          <p id="brief-error" className="mt-2 text-xs text-red-600">
            {errors.brief}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
        <Button type="submit" size="lg">
          Start a Project
          <ArrowIcon />
        </Button>
        <p className="max-w-xs text-xs leading-relaxed text-ink-faint">
          This opens your email client with the details filled in — nothing is
          submitted to a server.
        </p>
      </div>

      <AnimatePresence>
        {handedOff ? (
          <motion.div
            role="status"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transitions.fast}
            className="rounded-xl border border-accent/25 bg-accent-soft px-5 py-4 text-sm text-ink-soft"
          >
            Your email client should have opened with the message ready to send.
            If nothing happened, write to{" "}
            <a
              href={`mailto:${person.email}`}
              className="font-medium text-accent-deep underline underline-offset-4"
            >
              {person.email}
            </a>{" "}
            directly.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  required,
  ...props
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-mono text-[0.6875rem] tracking-[0.08em] text-ink-muted uppercase"
      >
        {label}
        {required ? (
          <span className="text-accent" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        name={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(fieldClass, error && "border-red-400")}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
