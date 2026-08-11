/**
 * Project content.
 *
 * Every feature, technology and interaction listed here was verified by reading
 * the project's repository and loading its live deployment. Nothing is
 * described that the source does not contain. Where a project is a concept or
 * demo, it says so — none of these are commercial deployments, and none of the
 * figures shown inside the demos themselves are treated as results.
 */

export type ProjectSlug =
  | "packaging"
  | "supermarket"
  | "school"
  | "real-estate"
  | "restaurant"
  | "clinic";

export type Detail = { title: string; body: string };

export interface Project {
  slug: ProjectSlug;
  /** Display index in the featured list — "01", "02"… */
  index: string;
  featured: boolean;
  title: string;
  /** The brand the demo is built for. */
  subject: string;
  category: string;
  /** Honest one-word framing of what this is. */
  status: string;
  /** Card-length description. */
  summary: string;
  /** Hero-length description on the case study. */
  overview: string;
  objective: string;
  opportunity: string;
  solution: string;
  /** Short tech chips shown on cards. */
  tech: string[];
  /** Full stack grouped for the case study. */
  stack: { group: string; items: string[] }[];
  features: Detail[];
  design: Detail[];
  technical: Detail[];
  challenges: Detail[];
  /** Three short facts shown under the case study hero. */
  facts: { label: string; value: string }[];
  liveUrl: string;
  githubUrl: string;
  /** Screenshots captured from the live deployment. */
  desktopShot: string;
  mobileShot: string;
  /** Accent used for the case study's atmosphere. */
  accent: "blue" | "violet" | "cyan";
  metaTitle: string;
  metaDescription: string;
}

export const projects: Project[] = [
  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: "packaging",
    index: "01",
    featured: true,
    title: "Interactive 3D Packaging Experience",
    subject: "The Pack Style",
    category: "Creative Development · WebGL",
    status: "Concept build",
    summary:
      "A packaging and print studio site built around one continuous 3D world. A single procedural rigid box carries the entire page — the camera, the lid hinge and the dieline unfold all interpolate from the same scroll journey.",
    overview:
      "A premium corporate site concept for a packaging and print studio. Rather than dropping a 3D widget into one section, the whole page is directed as a single camera move: one scene, one box, five waypoints. Scrolling advances a journey that simultaneously drives camera position, look-at target, the lid hinge, a dieline unfold and a set of satellite packaging pieces.",
    objective:
      "Show a physical, tactile product category on a screen — where a visitor cannot pick anything up — without falling back on a gallery of stock photography.",
    opportunity:
      "Packaging is bought on how it feels in the hand: board weight, foil, the resistance when a rigid box opens. A static image flattens all of that. Real-time 3D can restore the material read, but only if it is directed rather than left as a free-floating object spinning in a box.",
    solution:
      "One WebGL world spans the full page. The box geometry, its lid and its finishes are generated procedurally in code — no imported model — so finish switching is a material change rather than an asset swap. Scroll position maps onto a journey value that every part of the scene reads from, which is what makes the page feel like a single directed shot instead of five disconnected widgets.",
    tech: ["Next.js 16", "React Three Fiber", "Three.js", "GSAP ScrollTrigger", "Lenis"],
    stack: [
      { group: "Framework", items: ["Next.js 16", "React 19", "TypeScript"] },
      { group: "3D", items: ["Three.js", "React Three Fiber 9", "drei"] },
      { group: "Motion", items: ["GSAP + ScrollTrigger", "Framer Motion", "Lenis", "SplitType"] },
      { group: "Styling", items: ["Tailwind CSS 4", "Lightning CSS"] },
    ],
    features: [
      {
        title: "One continuous 3D world",
        body: "A single camera and a single box serve the entire page. Five waypoints — hero, intro, services, craft and capabilities — define camera position, look-at, lid angle, unfold amount and satellite count, and the scene interpolates between them as you scroll.",
      },
      {
        title: "Live finish and foil switching",
        body: "Gold leaf foil, kraft eco, silver metallic and matte minimal are rendered on the box in real time. Because the box is procedural, a finish is a change of material parameters rather than a second model to download.",
      },
      {
        title: "Procedural box geometry",
        body: "The rigid box, its lid, the ribbon and the surrounding satellite pieces are all constructed in code. There is no GLB or texture set to fetch, which is why the scene loads without a model-loading step.",
      },
      {
        title: "Pointer presence",
        body: "The camera drifts a fraction of a world unit with the pointer — deliberately small, so the object reads as having presence rather than as something being steered.",
      },
      {
        title: "Craft detail tabs",
        body: "Foil and emboss, material, structure and finishing each get their own panel with animated figures, so the production vocabulary of the business is on the page and not just implied by the 3D.",
      },
    ],
    design: [
      {
        title: "Copy left, object right",
        body: "Every section keeps its text in the left column so the canvas can be inset to the right on desktop and the camera can simply aim at the box. The layout and the 3D framing are designed as one decision.",
      },
      {
        title: "Aspect-compensated framing",
        body: "Field of view is vertical, so a narrow viewport shows less horizontally and the box would overflow. Each waypoint pushes the camera back along its own view axis in proportion to the aspect ratio, which keeps the composition intact from desktop down to phone.",
      },
      {
        title: "Restraint in the palette",
        body: "A near-black ground with a single warm gold accent. The 3D object is the only thing in the page allowed to be bright.",
      },
    ],
    technical: [
      {
        title: "Scroll as a single source of truth",
        body: "GSAP ScrollTrigger maps document scroll onto one journey value. Camera, lid hinge, unfold and satellites all read from it, so the scene can never fall out of sync with the page.",
      },
      {
        title: "Deferred scene loading",
        body: "The world scene is a dynamic import with SSR disabled, so the WebGL bundle is never part of the server render or the initial payload.",
      },
      {
        title: "Capability flags without hydration mismatch",
        body: "Browser capability reads go through useSyncExternalStore rather than a state-plus-effect pair, so the client gets the real value on first render and the server still has a stable snapshot to render against.",
      },
    ],
    challenges: [
      {
        title: "Keeping one object legible across five compositions",
        body: "A box framed for a hero shot is the wrong size for a services grid. Waypoints had to be tuned as a set rather than individually, with the aspect pullback applied on top, so no single viewport breaks the sequence.",
      },
      {
        title: "Material identity without an environment map budget",
        body: "Foil, kraft, metallic and matte have to be distinguishable at a glance on a dark page. The finishes are separated by roughness and metalness response rather than by colour alone.",
      },
    ],
    facts: [
      { label: "Scene", value: "One camera, five waypoints" },
      { label: "Geometry", value: "Procedural — no model files" },
      { label: "Finishes", value: "Four, switched live" },
    ],
    liveUrl: "https://web3d-alpha-five.vercel.app/",
    githubUrl: "https://github.com/mirfanaieng/web3d",
    desktopShot: "/images/work/packaging-desktop.jpg",
    mobileShot: "/images/work/packaging-mobile.jpg",
    accent: "violet",
    metaTitle: "Interactive 3D Packaging Experience",
    metaDescription:
      "A packaging studio site concept built on one continuous WebGL world — a procedural rigid box driven by scroll, with live finish and foil switching. Next.js, React Three Fiber, GSAP.",
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: "supermarket",
    index: "02",
    featured: true,
    title: "Smart Cash & Carry",
    subject: "Smart Cash & Carry",
    category: "E-Commerce · Product Discovery",
    status: "Interactive demo",
    summary:
      "A grocery storefront where search and category filtering swap the entire page between a curated home layout and a live results view — instantly, with no transition to wait out.",
    overview:
      "A supermarket and grocery web experience built around finding things quickly. The homepage runs two modes from one route: a curated merchandising layout of deals, fresh picks and essentials, and a filtered results view driven by search text and category. Cart, favourites and checkout are wired through a persisted store.",
    objective:
      "Make product discovery feel immediate on a catalogue where most visits start with either a search box or an aisle.",
    opportunity:
      "Grocery shopping online is a repeat, low-patience task. Anything that puts an animation between a keystroke and its results is friction, but the page still has to feel considered rather than utilitarian.",
    solution:
      "Search and category filtering resolve into one derived list, and the home-to-results swap is deliberately instant — no exit animation holds the view while someone is typing. Each view still animates its own contents in, so the page keeps its polish without ever making the shopper wait.",
    tech: ["Next.js 16", "React 19", "Zustand", "Motion", "Tailwind CSS 4"],
    stack: [
      { group: "Framework", items: ["Next.js 16", "React 19", "TypeScript"] },
      { group: "State", items: ["Zustand (cart, favourites)"] },
      { group: "Motion", items: ["Motion / Framer Motion", "Lenis smooth scroll"] },
      { group: "Performance", items: ["TanStack Virtual", "next/image"] },
      { group: "Styling", items: ["Tailwind CSS 4", "lucide-react"] },
    ],
    features: [
      {
        title: "Search and aisle filtering in one pass",
        body: "Query text and the selected category resolve into a single derived product list. Hot Deals is a virtual category — it matches anything currently discounted rather than a fixed tag.",
      },
      {
        title: "Two-mode homepage",
        body: "With no filters, the page is a merchandising layout: today's best deals, fresh vegetables, daily essentials and biggest savings. The moment a filter is active it becomes a results grid with a live count and a clear-filters control.",
      },
      {
        title: "Cart, favourites and checkout",
        body: "A persisted Zustand store backs the product cards, a floating cart bar that follows the page, and a multi-step checkout modal.",
      },
      {
        title: "Merchandising components",
        body: "Banner carousel, category ribbon, horizontal product rails, trust bar, feature strip and testimonials — the vocabulary a real storefront needs, built as reusable pieces rather than one-off markup.",
      },
      {
        title: "Considered empty state",
        body: "A no-results view with a suggestion and a route back to browsing, rather than a blank grid.",
      },
    ],
    design: [
      {
        title: "Instant where it counts",
        body: "The mode swap carries no exit animation. An AnimatePresence transition here would hold the old view on screen through every keystroke, and stalls outright if the frame loop is throttled.",
      },
      {
        title: "Scroll that lands on target",
        body: "Jumping to results is routed through the smooth-scroll instance rather than native scrollIntoView, which otherwise fights the animation loop and drifts past the anchor.",
      },
      {
        title: "Density that survives a phone",
        body: "Two columns on small screens, five on desktop, with card content that stays readable rather than shrinking proportionally.",
      },
    ],
    technical: [
      {
        title: "Derived state, not synced state",
        body: "The filtered list is computed from query and category with useMemo. There is no second copy of the catalogue to keep in step.",
      },
      {
        title: "Hydration-safe persistence",
        body: "The floating cart bar only appears once the persisted cart has actually loaded, so the server render and the first client render agree.",
      },
      {
        title: "Prioritised imagery",
        body: "Above-the-fold product images are marked priority; everything below is lazy, with the responsive sizes each grid actually renders at.",
      },
    ],
    challenges: [
      {
        title: "Animation that never gets in the way",
        body: "The interesting problem was deciding where motion is not allowed. Reveal and stagger on content, nothing at all on the search-to-results boundary.",
      },
      {
        title: "One layout, two jobs",
        body: "The same route has to work as a shopfront and as a search tool. Categories stay mounted in both modes because they are the primary navigation in each.",
      },
    ],
    facts: [
      { label: "Modes", value: "Curated + live results" },
      { label: "Aisles", value: "Eight, plus virtual deals" },
      { label: "State", value: "Persisted cart & favourites" },
    ],
    liveUrl: "https://smart-cash-n-carry-demo.vercel.app/",
    githubUrl: "https://github.com/mirfanaieng/smartcashNcarry-demo",
    desktopShot: "/images/work/supermarket-desktop.jpg",
    mobileShot: "/images/work/supermarket-mobile.jpg",
    accent: "blue",
    metaTitle: "Smart Cash & Carry — Premium E-Commerce Experience",
    metaDescription:
      "A grocery storefront demo with instant search and category filtering, a two-mode homepage, persisted cart and multi-step checkout. Next.js 16, React 19, Zustand.",
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: "school",
    index: "03",
    featured: true,
    title: "School Management Platform",
    subject: "Ghazali Public School",
    category: "Product · Multi-Role Portals",
    status: "Website & portal prototype",
    summary:
      "A public school site with three role-specific portals behind it. Parent, student and teacher each get a different view of the same record, and the homepage preview of each portal is drawn with the real dashboard components.",
    overview:
      "A school website joined to three portal experiences. Parents track attendance, results and fees across multiple children; students get a timetable, homework diary, live rank and an exportable report card; teachers mark a roster, enter marks subject by subject and bulk-sync a term. The marketing site and the product sit in one application.",
    objective:
      "Give three audiences with very different jobs a view of one academic record, without building three separate products.",
    opportunity:
      "School software usually splits into a brochure site and an unrelated portal that feels like a different company built it. Keeping both in one design system means a parent moves from an admissions page to their child's attendance without a visible seam.",
    solution:
      "One data shape, three interfaces. The homepage portal showcase is deliberately built from the same chart components the dashboards use, so the preview cannot drift away from the product it is advertising — if a dashboard chart changes, the marketing preview changes with it.",
    tech: ["Next.js 16", "React 19", "Framer Motion", "Firebase", "Tailwind CSS 4"],
    stack: [
      { group: "Framework", items: ["Next.js 16", "React 19", "TypeScript"] },
      { group: "Portals", items: ["Parent", "Student", "Teacher"] },
      { group: "Data viz", items: ["Custom SVG charts — trend, bar, ring, meter"] },
      { group: "Services", items: ["Firebase (Auth, Firestore, Storage) configured"] },
      { group: "Styling", items: ["Tailwind CSS 4", "Framer Motion", "lucide-react"] },
    ],
    features: [
      {
        title: "Parent portal",
        body: "Multi-child switching, attendance trends, fee and voucher history and exam date sheets — every child on one screen, switched in a tap.",
      },
      {
        title: "Student portal",
        body: "Today's schedule, a digital homework diary, live class rank and a report card export.",
      },
      {
        title: "Teacher portal",
        body: "A smart attendance grid that marks a full roster quickly, an academic gradebook entered subject by subject, spreadsheet bulk sync for a whole term, and class analytics.",
      },
      {
        title: "Previews built from the product",
        body: "The three-tab portal showcase on the homepage renders live miniatures using the same chart components as the dashboards, not screenshots of them.",
      },
      {
        title: "Public site",
        body: "Hero, academic pillars, board results, campuses, gallery, testimonials and an admissions flow, plus a portal sign-in that routes by the selected role.",
      },
    ],
    design: [
      {
        title: "One system across marketing and product",
        body: "The same tokens, buttons, fields and charts run through the public pages and the dashboards, so the transition from browsing to signing in has no visual break.",
      },
      {
        title: "Charts drawn, not imported",
        body: "Trend, horizontal bar, ring and meter components are hand-built in SVG. No charting library, and each one is styled to the same design language as everything else.",
      },
      {
        title: "Tabs that carry real state",
        body: "The portal switcher uses a shared layout indicator and an animated panel swap, with proper tab and tabpanel semantics underneath.",
      },
    ],
    technical: [
      {
        title: "Role-shaped routes",
        body: "Each portal is its own route with its own data module, so the three experiences can diverge in layout while staying in one codebase.",
      },
      {
        title: "Firebase wired for auth and data",
        body: "Auth, Firestore and Storage are initialised from environment variables. The prototype's sign-in validates input and routes by role; it is a demo sign-in, not an enforced authentication boundary.",
      },
      {
        title: "Reduced-motion aware",
        body: "Every animated transition — including the tab indicator — collapses to zero duration when the visitor asks for reduced motion.",
      },
    ],
    challenges: [
      {
        title: "Three audiences, one record",
        body: "The same attendance figure means different things to a parent, a student and a teacher. Each portal frames it for the decision that role actually makes rather than showing the same table three times.",
      },
      {
        title: "Keeping the preview honest",
        body: "Marketing previews rot the moment the product moves. Building them from the real chart components was the cheapest way to make that impossible.",
      },
    ],
    facts: [
      { label: "Portals", value: "Parent · Student · Teacher" },
      { label: "Charts", value: "Custom SVG, no library" },
      { label: "Routes", value: "Site + admissions + 3 dashboards" },
    ],
    liveUrl: "https://school-demo-seven-delta.vercel.app/",
    githubUrl: "https://github.com/mirfanaieng/school-management-platform",
    desktopShot: "/images/work/school-desktop.jpg",
    mobileShot: "/images/work/school-mobile.jpg",
    accent: "blue",
    metaTitle: "School Management Platform — Parent, Student & Teacher Portals",
    metaDescription:
      "A school website joined to three role-specific portals, with custom SVG dashboards and homepage previews built from the real product components. Next.js 16, React 19, Firebase.",
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: "real-estate",
    index: "04",
    featured: true,
    title: "Property Discovery Platform",
    subject: "Faisalabad Property Discovery",
    category: "Product Concept · 3D",
    status: "Platform concept",
    summary:
      "A property discovery concept fronted by a procedurally generated 3D skyline. Residential and commercial filtering, project showcases, a locations explorer, payment plans and lead capture.",
    overview:
      "A real-estate platform concept for Faisalabad. The hero is a WebGL architectural scene — towers, facades and city layout generated in code rather than modelled — and the rest of the page is the discovery journey: featured property, projects, filtering, locations, investment framing, payment plans, amenities and a lead form.",
    objective:
      "Take the parts of property buying that are usually PDFs and phone calls — plans, locations, payment schedules — and put them into one browsable experience.",
    opportunity:
      "Local property marketing leans on printed brochures and message threads. The information a buyer actually compares on is fragmented across all of them, which makes shortlisting harder than it needs to be.",
    solution:
      "A single page that moves from aspiration to detail: an atmospheric 3D skyline to set the tone, then progressively more concrete tools — filters, an interactive locations explorer with map visualisation, a payment plan experience and a lead form that captures a real enquiry.",
    tech: ["Next.js 14", "React Three Fiber", "Three.js", "Framer Motion", "Tailwind CSS"],
    stack: [
      { group: "Framework", items: ["Next.js 14", "React 18", "TypeScript"] },
      { group: "3D", items: ["Three.js", "React Three Fiber 8", "drei", "postprocessing"] },
      { group: "Motion", items: ["Framer Motion 11", "custom reveal & parallax"] },
      { group: "Styling", items: ["Tailwind CSS 3", "lucide-react"] },
    ],
    features: [
      {
        title: "Procedural 3D skyline",
        body: "The hero city is generated: tower massing, facade patterns and site layout are all computed, so the scene ships as code rather than as a heavy model download.",
      },
      {
        title: "Property discovery and filtering",
        body: "A filter sheet narrows the catalogue across residential and commercial listings, with property cards and a featured property treatment.",
      },
      {
        title: "Locations explorer",
        body: "Named Faisalabad locations with an accompanying map visualisation, so a buyer can move between areas rather than scanning a list.",
      },
      {
        title: "Payment plan experience",
        body: "Instalment schedules presented as an interactive breakdown instead of a static table.",
      },
      {
        title: "Lead capture",
        body: "A structured enquiry form plus a persistent WhatsApp affordance, which is how this market actually makes first contact.",
      },
    ],
    design: [
      {
        title: "Dark for atmosphere, then light for detail",
        body: "The skyline opens on a deep navy night scene; the working sections that follow lift into lighter surfaces where dense information has to stay legible.",
      },
      {
        title: "Editorial property cards",
        body: "Large imagery with restrained typographic overlays, rather than the specification-table style most listing sites default to.",
      },
      {
        title: "Honest about its own data",
        body: "The site states plainly that projects, pricing, availability and statistics shown are illustrative sample data, not verified listings.",
      },
    ],
    technical: [
      {
        title: "Generated architecture",
        body: "Separate modules handle tower geometry, facade patterning and city layout, which is what makes the skyline variable without an asset pipeline.",
      },
      {
        title: "Scene fallback path",
        body: "The 3D hero has an explicit fallback component for when the canvas cannot or should not run.",
      },
      {
        title: "Reusable motion layer",
        body: "Reveal, text reveal, parallax and counter primitives are shared across every section instead of re-declared per component.",
      },
    ],
    challenges: [
      {
        title: "Atmosphere without weight",
        body: "A photoreal city would have meant a large model budget on a page most people open on a phone. Generating the skyline kept the payload small enough that the 3D could stay.",
      },
      {
        title: "Aspiration next to arithmetic",
        body: "Payment plans and filters are unglamorous but decisive. They had to sit in the same page as the skyline without either one undercutting the other.",
      },
    ],
    facts: [
      { label: "Hero", value: "Procedural WebGL skyline" },
      { label: "Journey", value: "Discover → compare → enquire" },
      { label: "Data", value: "Illustrative sample data" },
    ],
    liveUrl: "https://realestate-eosin-five.vercel.app/",
    githubUrl: "https://github.com/mirfanaieng/realestate",
    desktopShot: "/images/work/real-estate-desktop.jpg",
    mobileShot: "/images/work/real-estate-mobile.jpg",
    accent: "cyan",
    metaTitle: "Property Discovery Platform Concept",
    metaDescription:
      "A real-estate discovery concept with a procedurally generated 3D skyline, residential and commercial filtering, a locations explorer, payment plans and lead capture.",
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: "restaurant",
    index: "05",
    featured: false,
    title: "Restaurant Digital Experience",
    subject: "Moon Grill",
    category: "Hospitality · Ordering",
    status: "Interactive demo",
    summary:
      "A two-branch restaurant site where the chosen location persists and shapes the rest of the visit — a large menu with search and virtualised rendering, a basket, reservations and a gallery.",
    overview:
      "A family restaurant experience for a business with two branches. Choosing a branch is the first thing that happens and it persists across visits, because it determines which kitchen an order and a reservation belong to. Behind it sits a large structured menu with category navigation and search, a persisted basket and a reservation flow.",
    objective:
      "Handle a multi-branch restaurant properly — where an order or a table booking is meaningless until you know which location it is for.",
    opportunity:
      "Most restaurant sites treat multiple branches as a line in the footer. If the site is going to take orders and reservations, the branch has to be a first-class piece of state rather than an afterthought.",
    solution:
      "A branch selection step on first visit, persisted so returning visitors are not asked twice, surfaced permanently in the header so it can be changed at any point. The menu is held as structured data with a pairings layer, and rendered through virtualisation so the length of the catalogue does not cost scrolling performance.",
    tech: ["Next.js 16", "React 19", "Zustand", "Framer Motion", "Tailwind CSS 4"],
    stack: [
      { group: "Framework", items: ["Next.js 16", "React 19", "TypeScript"] },
      { group: "State", items: ["Zustand with persistence — branch, cart, favourites"] },
      { group: "Performance", items: ["TanStack Virtual", "next/image"] },
      { group: "Styling", items: ["Tailwind CSS 4", "Framer Motion", "lucide-react"] },
    ],
    features: [
      {
        title: "Branch as persisted state",
        body: "A selection modal on first visit, stored locally and shown in the header, with each branch carrying its own contact routing.",
      },
      {
        title: "Structured menu experience",
        body: "A large menu held as data with category navigation, search and a pairings layer, rendered with virtualisation to keep long lists smooth.",
      },
      {
        title: "Basket and checkout",
        body: "A floating basket bar that animates its running total as items change, opening into a checkout modal.",
      },
      {
        title: "Reservations and concierge",
        body: "A table reservation section alongside signature dishes, the craft story, a gallery with lightbox and testimonials.",
      },
    ],
    design: [
      {
        title: "Warm dark with brass",
        body: "A near-black ground with brass accents and a serif display face — the register a family restaurant with a live-fire kitchen actually occupies.",
      },
      {
        title: "Cursor companion on desktop only",
        body: "A contextual cursor that reacts to interactive regions, disabled entirely on coarse pointers.",
      },
      {
        title: "Totals that animate as numbers",
        body: "The basket total transitions between values rather than snapping, so a change registers without needing a flash or a toast.",
      },
    ],
    technical: [
      {
        title: "Partial persistence",
        body: "Only the selected branch is persisted from the branch store — modal state deliberately is not, so a returning visitor is never greeted by a dialog they already dismissed.",
      },
      {
        title: "Hydration gating",
        body: "The basket bar waits for the persisted cart to load before it can appear, which keeps the first client render matching the server.",
      },
    ],
    challenges: [
      {
        title: "A large menu that still feels fast",
        body: "Hundreds of dishes across several categories is enough to make naive rendering visibly stutter on a mid-range phone. Virtualisation keeps only what is on screen mounted.",
      },
    ],
    facts: [
      { label: "Branches", value: "Two, persisted" },
      { label: "Menu", value: "Structured data + search" },
      { label: "Flows", value: "Order and reserve" },
    ],
    liveUrl: "https://restaurant-demo-one-ivory.vercel.app",
    githubUrl: "https://github.com/mirfanaieng/restaurant-demo",
    desktopShot: "/images/work/restaurant-desktop.jpg",
    mobileShot: "/images/work/restaurant-mobile.jpg",
    accent: "violet",
    metaTitle: "Restaurant Digital Experience",
    metaDescription:
      "A two-branch restaurant demo with persisted branch selection, a virtualised menu with search, a basket and a reservation flow. Next.js 16, React 19, Zustand.",
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: "clinic",
    index: "06",
    featured: false,
    title: "Healthcare & Clinic Experience",
    subject: "Vessante Aesthetic Institute",
    category: "Healthcare · WebGL",
    status: "Concept build",
    summary:
      "A clinic concept where the imagery is synthesised rather than sourced — a GLSL silk hero, SVG-generated tissue surfaces behind the before/after slider, and a lathed glass bottle you can spin.",
    overview:
      "A concept site for an aesthetic and dermatology practice, built to a bright ivory and champagne art direction. Its distinguishing constraint is that almost none of the imagery is photographic: the hero is a shader, the before/after surfaces are generated in SVG, and the product viewer is real geometry.",
    objective:
      "Build a credible premium healthcare experience without using photography of patients, procedures or results.",
    opportunity:
      "Outcome imagery is the hardest asset in this category to source ethically, and stock alternatives read as false immediately. Generating the visuals sidesteps the problem and makes the demo honest about what it is.",
    solution:
      "Every surface is synthesised. A displaced plane lit with a two-light model gives the hero its silk; fractal turbulence in SVG produces dermal texture at two tissue states for the before/after slider; the boutique products are lathed geometry with partially transmissive glass. Video previews are generated with a script rather than licensed.",
    tech: ["Next.js 15", "React Three Fiber", "GLSL", "Framer Motion", "Radix UI"],
    stack: [
      { group: "Framework", items: ["Next.js 15", "React 19", "TypeScript"] },
      { group: "3D", items: ["Three.js", "React Three Fiber 9", "drei", "custom GLSL"] },
      { group: "Interface", items: ["Radix UI — Dialog, Accordion, Tabs, Slider"] },
      { group: "Motion", items: ["Framer Motion 12", "Lenis"] },
      { group: "Styling", items: ["Tailwind CSS 3"] },
    ],
    features: [
      {
        title: "Shader hero",
        body: "A displaced plane lit with a two-light Blinn-Phong model. Normals come from finite differences of the height field in the vertex shader — elevation alone gives no shading cue and the surface reads as fog.",
      },
      {
        title: "Generated tissue surfaces",
        body: "The before/after slider shows one synthesised surface at two roughness values, built from fractal turbulence with displacement and diffuse lighting in SVG. No image assets, and no borrowed patient photography.",
      },
      {
        title: "Product viewer",
        body: "A lathed glass bottle with drag-to-spin, using partial transmission on a physical material so each bottle keeps its own tinted identity against a white card.",
      },
      {
        title: "Three-step booking drawer",
        body: "A consultation flow in a glass drawer with a confirmation state, alongside a treatment grid with filtering and video previews, a boutique, reels and an FAQ.",
      },
    ],
    design: [
      {
        title: "Ivory, not white",
        body: "The ground is a warm off-white so champagne and blush accents have something to sit against. Headings use a warm near-black rather than pure black.",
      },
      {
        title: "Gold that passes contrast",
        body: "Champagne cannot hold accessible text contrast on ivory, so it is restricted to borders and fills; the primary button takes its weight from darkness instead of colour, and gold text uses a deeper tone that clears 4.5:1.",
      },
      {
        title: "Light-ground effects",
        body: "On a bright page, additive particles are invisible. The drifting motes are alpha-blended and the fabric reads by going darker in its troughs rather than accumulating brightness.",
      },
    ],
    technical: [
      {
        title: "Two-octave height field",
        body: "Normals need three noise evaluations per vertex, so the height field runs two octaves and the fine weave detail is added in the fragment stage instead.",
      },
      {
        title: "Descender-safe masked reveals",
        body: "Display headings run a line-height below 1, so a plain overflow clip slices descenders off masked word reveals. The utility pads the clip region and cancels the padding with a matching negative margin.",
      },
      {
        title: "Generated media",
        body: "Treatment previews and testimonial reels are synthesised by a shell script from ffmpeg's built-in sources, with audio, so the sound toggles do something real.",
      },
    ],
    challenges: [
      {
        title: "Transmissive glass on a light page",
        body: "Fully transmissive material only reads against contrast — over a transparent canvas every bottle becomes a silhouette, and forcing the buffer to the card colour makes them vanish. Partial transmission keeps each material's own shading.",
      },
      {
        title: "Two states that differ by texture, not brightness",
        body: "Skin tone is held near-constant across the roughness range. If tone tracked roughness, the before/after pair would differ mainly in brightness and the smooth state would fade into the page.",
      },
    ],
    facts: [
      { label: "Imagery", value: "Synthesised, not stock" },
      { label: "Hero", value: "Custom GLSL silk" },
      { label: "Scope", value: "Fictional clinic concept" },
    ],
    liveUrl: "https://clinic-seven-bice.vercel.app",
    githubUrl: "https://github.com/mirfanaieng/clinic",
    desktopShot: "/images/work/clinic-desktop.jpg",
    mobileShot: "/images/work/clinic-mobile.jpg",
    accent: "cyan",
    metaTitle: "Healthcare & Clinic Digital Experience",
    metaDescription:
      "A clinic concept with a custom GLSL hero, SVG-generated tissue surfaces for a before/after slider and a real-time product viewer. Next.js 15, React Three Fiber, Radix UI.",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const additionalProjects = projects.filter((p) => !p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Wraps around, so the last case study still offers somewhere to go. */
export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
