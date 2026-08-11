/**
 * Professional history — taken verbatim in substance from the CV.
 * No metrics, outcomes or responsibilities have been added.
 */

export interface Role {
  id: string;
  title: string;
  organisation: string;
  location?: string;
  period: string;
  /** Shown collapsed; the rest expands. */
  summary: string;
  points: string[];
  current?: boolean;
  /** Marks the anchor role in the timeline. */
  primary?: boolean;
}

export const roles: Role[] = [
  {
    id: "independent",
    title: "Independent AI & Software Development",
    organisation: "Independent Software & AI Projects",
    period: "Oct 2024 — Present",
    current: true,
    summary:
      "Building and deploying software and web application prototypes across several industries, alongside continued technical development in AI and modern application architecture.",
    points: [
      "Built and deployed software and web application prototypes across real estate, education, healthcare, retail, restaurants and manufacturing/packaging.",
      "Developed modern responsive web experiences and business-focused application concepts using AI-assisted development workflows.",
      "Built property discovery, school portal, ecommerce, restaurant, clinic and corporate website prototypes with interactive user experiences.",
      "Worked with modern development workflows including GitHub, Vercel and AI-assisted coding tools for rapid product prototyping and iteration.",
      "Explored AI-powered product development, automation and modern web application architecture.",
    ],
  },
  {
    id: "ai4lyf",
    title: "AI Engineer",
    organisation: "AI4LYF",
    location: "Lahore, Pakistan",
    period: "Jun 2021 — Oct 2024",
    primary: true,
    summary:
      "Three and a half years across the full machine-learning lifecycle — data preparation, experimentation, model development, evaluation and application integration.",
    points: [
      "Developed and optimised machine-learning and deep-learning solutions using Python, PyTorch, TensorFlow and Scikit-learn for real-world applications.",
      "Built a Pix2Pix GAN-based image reconstruction system, experimenting with MAE, VGG, content and classifier-based loss functions for imaging enhancement.",
      "Developed CNN-based multiclass and multilabel classification models using hybrid real and GAN-generated datasets, and evaluated the reliability of synthetic training data.",
      "Built interactive data and biomarker monitoring dashboards using Python Dash, improving reporting and visual analysis workflows.",
      "Automated document digitisation and data extraction using OpenCV, EasyOCR and AWS Textract, reducing manual data-entry requirements.",
      "Developed machine-learning models using XGBoost and ExtraTrees for biomedical audio classification across four clinical conditions.",
      "Designed and led a data collection framework containing 20K+ validated samples, including backend application design, validation workflows and team training.",
    ],
  },
  {
    id: "dl-lab",
    title: "AI / Machine Learning Intern",
    organisation: "DL Lab, KICS, UET Lahore",
    period: "Jan 2021 — Feb 2021",
    summary: "Supported machine-learning and AI research projects.",
    points: [
      "Supported machine-learning and AI research projects.",
      "Worked with data preparation, model experimentation and implementation of machine-learning concepts.",
    ],
  },
  {
    id: "digisol",
    title: "Web Developer Intern",
    organisation: "DigiSol",
    location: "Lahore, Pakistan",
    period: "Sep 2020 — Mar 2021",
    summary: "Web development with Laravel and Magento in a professional development team.",
    points: [
      "Contributed to web development projects using Laravel and Magento.",
      "Worked on application functionality, frontend integration and web development tasks within a professional development environment.",
    ],
  },
  {
    id: "kics",
    title: "Data Analytics / AI Intern",
    organisation: "KICS, UET Lahore",
    location: "Lahore, Pakistan",
    period: "Oct 2020 — Dec 2020",
    summary: "Data analytics and machine-learning work, including an interactive regression dashboard.",
    points: [
      "Worked on data analytics and machine-learning related tasks.",
      "Developed an interactive regression dashboard using Django, supporting data visualisation and model evaluation.",
    ],
  },
];
