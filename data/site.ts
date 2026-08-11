/**
 * Identity, contact details and navigation.
 *
 * Everything here is either supplied directly by Muhammad Irfan or taken from
 * his CV. Nothing is inferred.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://muhammad-irfan.vercel.app";

export const person = {
  name: "Muhammad Irfan",
  role: "AI Engineer",
  secondaryRole: "Software Engineer",
  roleLine: "AI Engineer · Software Engineer",
  location: "Faisalabad, Punjab, Pakistan",
  shortLocation: "Faisalabad, Pakistan",
  email: "m.irfan.aiengineer@gmail.com",
  phone: "+923244715265",
  phoneDisplay: "+92 324 4715265",
  github: "https://github.com/mirfanaieng",
  githubHandle: "mirfanaieng",
  linkedin: "https://www.linkedin.com/in/muhammad-irfan-011120179/",
  resume: "/muhammad-irfan-cv.pdf",
  experienceYears: "3+",
  availability: "Available for full-time roles and project work",
} as const;

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "AI Engineering", href: "/#ai-engineering" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
] as const;

/** The capability strip below the hero. Short enough to read at a glance. */
export const capabilities = [
  "AI Engineering",
  "Machine Learning",
  "Software Engineering",
  "Automation",
  "Modern Web",
  "3D Experiences",
] as const;

export const education = {
  degree: "BS Software Engineering",
  institution: "The University of Lahore",
  period: "2014 — 2019",
  cgpa: "3.71 / 4.00",
} as const;

/**
 * AWS learning plans and courses. Deliberately not labelled "certifications" —
 * the CV lists them under continuous learning.
 */
export const continuousLearning = [
  "AWS Artificial Intelligence Practitioner Learning Plan",
  "Introduction to Amazon SageMaker",
  "Amazon Bedrock: Getting Started",
  "Planning a Generative AI Project",
  "Foundations of Prompt Engineering",
] as const;
