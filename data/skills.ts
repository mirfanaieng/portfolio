/**
 * Technical skills, grouped.
 *
 * Sourced from the CV, with web and tooling entries corroborated by the six
 * project repositories. No proficiency percentages: there is no objective
 * measurement behind a number like that, so none is shown.
 */

export interface SkillGroup {
  id: string;
  title: string;
  /** What this group is actually used for — shown when the group opens. */
  context: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "ml",
    title: "AI & Machine Learning",
    context:
      "Classification, regression and evaluation work, from feature engineering through to judging whether a result can be trusted.",
    items: [
      "Machine Learning",
      "Classification",
      "Regression",
      "Feature Engineering",
      "Model Evaluation",
      "Scikit-learn",
      "XGBoost",
      "ExtraTrees",
    ],
  },
  {
    id: "dl",
    title: "Deep Learning",
    context:
      "Network architectures and training objectives — convolutional classifiers and generative models for image reconstruction.",
    items: [
      "PyTorch",
      "TensorFlow",
      "CNNs",
      "GANs",
      "Pix2Pix",
      "Image Reconstruction",
      "Loss Function Design",
    ],
  },
  {
    id: "genai",
    title: "Generative AI",
    context:
      "Building applications on top of language models rather than training them from scratch.",
    items: [
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "Generative AI",
      "AI Application Development",
    ],
  },
  {
    id: "cv",
    title: "Computer Vision",
    context:
      "Image processing and text extraction, mostly in service of automating work that was being done by hand.",
    items: ["OpenCV", "Image Processing", "OCR", "EasyOCR", "Tesseract"],
  },
  {
    id: "cloud",
    title: "Cloud AI",
    context:
      "Managed services used where a hosted model beats maintaining one, plus continued AWS learning.",
    items: ["AWS Textract", "Amazon SageMaker", "Amazon Bedrock", "AWS"],
  },
  {
    id: "backend",
    title: "Backend & Software",
    context:
      "Python services and APIs — the layer that turns a model or a workflow into something an application can call.",
    items: [
      "Python",
      "Django",
      "REST APIs",
      "SQL",
      "Database Integration",
      "Docker",
      "API Integration",
    ],
  },
  {
    id: "data",
    title: "Data",
    context:
      "Preparation, validation and visualisation — the work that decides whether everything downstream is worth doing.",
    items: [
      "Pandas",
      "NumPy",
      "Data Validation",
      "Data Pipelines",
      "Plotly",
      "Dash",
      "Seaborn",
    ],
  },
  {
    id: "web",
    title: "Modern Web",
    context:
      "The stack behind the six shipped project deployments: typed React applications, deployed continuously.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js / React Three Fiber",
      "Responsive Web Development",
    ],
  },
  {
    id: "tooling",
    title: "Development",
    context: "How the work gets built, versioned and shipped.",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Docker",
      "AI-Assisted Development",
      "Rapid Prototyping",
    ],
  },
];

export interface Service {
  id: string;
  index: string;
  title: string;
  body: string;
  tags: string[];
}

export const services: Service[] = [
  {
    id: "ai-engineering",
    index: "01",
    title: "AI Engineering",
    body: "Machine-learning and deep-learning development end to end — data preparation, experimentation, model development, evaluation and the integration work that turns a model into something usable.",
    tags: ["PyTorch", "TensorFlow", "Scikit-learn", "Evaluation"],
  },
  {
    id: "genai",
    index: "02",
    title: "Generative AI Applications",
    body: "Applications built on language models: retrieval-augmented generation, prompt design and the surrounding software that makes an LLM feature dependable rather than a demo.",
    tags: ["LLMs", "RAG", "Prompt Engineering"],
  },
  {
    id: "software",
    index: "03",
    title: "Software Engineering",
    body: "Python backend and application development — APIs, database integration and the services that sit between a model and the people using it.",
    tags: ["Python", "Django", "REST APIs", "SQL"],
  },
  {
    id: "web",
    index: "04",
    title: "Modern Web Applications",
    body: "Typed React and Next.js product experiences, responsive from phone to desktop, deployed continuously — the discipline behind every project in the work section.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    id: "automation",
    index: "05",
    title: "Automation",
    body: "Document digitisation and workflow automation using computer vision, OCR and cloud extraction services, aimed at removing manual data entry from a process.",
    tags: ["OpenCV", "OCR", "AWS Textract", "Pipelines"],
  },
  {
    id: "3d",
    index: "06",
    title: "Interactive 3D Experiences",
    body: "Real-time WebGL built into a product rather than bolted on — procedural geometry, custom shaders and scroll-directed scenes that stay fast on a mid-range phone.",
    tags: ["Three.js", "React Three Fiber", "GLSL", "WebGL"],
  },
];

export interface ProcessStep {
  index: string;
  title: string;
  body: string;
}

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Understand",
    body: "Get clear on the problem and what the business or product actually needs, including what the available data or constraints will realistically support.",
  },
  {
    index: "02",
    title: "Design",
    body: "Define the architecture, the interface and the interaction strategy — decide the shape of the thing before writing the parts of it that are expensive to change.",
  },
  {
    index: "03",
    title: "Build",
    body: "Implement the system: models, services, application code and the interface, in working increments rather than one large reveal.",
  },
  {
    index: "04",
    title: "Launch & Iterate",
    body: "Deploy it, test it against real use, then optimise and improve — performance, accessibility and the details that only surface once something is live.",
  },
];
