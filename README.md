# Muhammad Irfan — Portfolio

Personal site for an AI Engineer and Software Engineer. Next.js App Router,
React 19, Tailwind CSS 4, Motion and React Three Fiber.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npx eslint .     # lint
npx tsc --noEmit # types
```

## Before deploying

Set the canonical origin — sitemap, robots, Open Graph and every canonical URL
read from it:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Without it the build falls back to a placeholder in `data/site.ts`, and the
metadata will point at a domain that does not exist.

## Layout

```
app/
  layout.tsx            fonts, metadata, Person structured data, chrome
  page.tsx              homepage section order
  globals.css           design tokens, utilities, keyframes
  not-found.tsx         404
  opengraph-image.tsx   generated social card
  robots.ts sitemap.ts  generated from data/projects.ts
  work/
    page.tsx            all six projects
    [slug]/page.tsx     case study template + generateStaticParams
components/
  navigation/ hero/ ai/ sections/ work/ contact/ three/ motion/ ui/
data/
  site.ts               identity, contact, navigation, education
  projects.ts           the six projects and their case study content
  genai.ts              the two RAG systems in the Generative AI section
  experience.ts         roles, verbatim in substance from the CV
  ai-work.ts            ML lifecycle stages and the AI work cards
  skills.ts             skill groups, services, process
lib/
  motion.ts             durations, easings, shared variants
  hooks.ts              media queries, reduced motion, 3D capability probe
public/images/work/     screenshots captured from the live deployments
public/images/genai/    screenshots of the two RAG demos
```

## Content rules

Everything in `data/` is either supplied directly, taken from the CV, or
verified by reading a project's repository and loading its deployment. There
are no invented metrics, clients, outcomes or features. Projects that are
concepts or demos say so in their `status` field, and that string is rendered
next to the title everywhere the project appears.

Adding a seventh project means adding one entry to `projects.ts`, plus a
desktop and mobile screenshot in `public/images/work/`. Nothing else needs
touching — the homepage, the work index, the sitemap and the case study route
all read from that array.

## 3D

Two WebGL scenes, both procedural — there are no model or texture files in the
repository.

- **Hero neural core** (`components/three/NeuralCore.tsx`) — a node lattice
  derived from an icosahedron, with a fresnel nucleus and a seeded particle
  field. Nodes deepen in colour near the pointer.
- **Packaging viewer** (`components/three/PackagingViewer.tsx`) — a rigid box
  with four switchable finishes, on the packaging case study.

Both are dynamic imports with SSR disabled, so Three.js is never in the initial
payload. `lib/hooks.ts` gates them on viewport width, hardware hints and a real
WebGL context probe; below that bar, or under `prefers-reduced-motion`, the
hero falls back to an animated SVG built from the same visual vocabulary
(`components/hero/NeuralFallback.tsx`). A React error boundary swaps in the
same fallback if a context is lost at runtime.

## Live previews

Case studies embed the actual deployment in an iframe, but only after the
visitor asks for it — the default state is a screenshot with a load control.
Six live Next.js apps behind a page that has its own WebGL scene would not be
defensible otherwise.

## Contact form

No backend is configured. The form validates, then composes a structured
`mailto:` and hands it to the visitor's mail client. It never reports a
successful send. To make it send server-side, replace `handleSubmit` in
`components/contact/ContactForm.tsx` with a POST to a route handler — the field
names are already the payload shape.
