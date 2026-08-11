/**
 * The AI engineering section.
 *
 * The pipeline stages describe how the documented work at AI4LYF was actually
 * carried out; the cards below are the individual pieces of that work. Nothing
 * here goes beyond what the CV records — in particular there are no accuracy
 * figures, no model comparisons and no commercial outcomes, because none were
 * supplied.
 */

export interface PipelineStage {
  id: string;
  index: string;
  label: string;
  headline: string;
  body: string;
  /** Concrete techniques or tools used at this stage. */
  markers: string[];
}

export const pipeline: PipelineStage[] = [
  {
    id: "research",
    index: "01",
    label: "Research",
    headline: "Start from the problem, not the model",
    body: "Understanding what a domain actually needs before choosing an approach — reading the problem, the constraints and what the available data can honestly support.",
    markers: ["Problem framing", "Approach selection", "Feasibility"],
  },
  {
    id: "data",
    index: "02",
    label: "Data",
    headline: "The dataset is the project",
    body: "Designing and leading a data collection framework of 20K+ validated samples, including the backend application it was gathered through, the validation workflows around it and training for the people doing the collection.",
    markers: ["20K+ validated samples", "Validation workflows", "Backend design", "Team training"],
  },
  {
    id: "experimentation",
    index: "03",
    label: "Experimentation",
    headline: "Loss functions are a design decision",
    body: "Running experiments across architectures and objectives — MAE, VGG, content and classifier-based losses on the image reconstruction work, and hybrid real plus GAN-generated datasets on the classifiers.",
    markers: ["MAE / VGG / content loss", "Classifier-based loss", "Hybrid datasets"],
  },
  {
    id: "modelling",
    index: "04",
    label: "Model Development",
    headline: "Deep learning and classical, whichever fits",
    body: "Pix2Pix GAN image reconstruction and CNN multiclass and multilabel classifiers in PyTorch and TensorFlow; XGBoost and ExtraTrees for biomedical audio classification where a gradient-boosted model was the better answer.",
    markers: ["Pix2Pix GAN", "CNN classifiers", "XGBoost", "ExtraTrees"],
  },
  {
    id: "evaluation",
    index: "05",
    label: "Evaluation",
    headline: "Ask whether the data can be trusted",
    body: "Evaluating the reliability of synthetic training data and its effect on downstream model performance — treating GAN-generated data as something to be verified rather than assumed.",
    markers: ["Synthetic data reliability", "Downstream impact", "Model evaluation"],
  },
  {
    id: "integration",
    index: "06",
    label: "Application Integration",
    headline: "A model nobody can use is not finished",
    body: "Turning research-oriented work into software people operate: interactive biomarker monitoring dashboards in Python Dash, and automated document digitisation pipelines that removed manual data entry.",
    markers: ["Python Dash dashboards", "Document automation", "Application integration"],
  },
];

export interface AICard {
  id: string;
  title: string;
  discipline: string;
  body: string;
  stack: string[];
}

export const aiWork: AICard[] = [
  {
    id: "pix2pix",
    title: "Pix2Pix Image Reconstruction",
    discipline: "Generative Deep Learning",
    body: "A GAN-based image reconstruction system for imaging enhancement, built and optimised across MAE, VGG, content and classifier-based loss functions to find the objective that produced the most usable reconstruction.",
    stack: ["PyTorch", "Pix2Pix GAN", "Loss engineering"],
  },
  {
    id: "cnn",
    title: "CNN Classification",
    discipline: "Computer Vision",
    body: "Multiclass and multilabel classification models trained on hybrid datasets that combined real samples with GAN-generated ones, alongside an assessment of how far synthetic training data could be relied on.",
    stack: ["PyTorch", "TensorFlow", "CNNs"],
  },
  {
    id: "documents",
    title: "Document Intelligence",
    discipline: "Automation · OCR",
    body: "Automated document digitisation and data extraction, combining classical image processing with OCR and a managed extraction service to cut manual data-entry work out of the loop.",
    stack: ["OpenCV", "EasyOCR", "AWS Textract"],
  },
  {
    id: "audio",
    title: "Biomedical Audio Classification",
    discipline: "Applied Machine Learning",
    body: "Gradient-boosted and ensemble models for classifying biomedical audio across four clinical conditions, where engineered features and tree ensembles outperformed the reach for a deeper network.",
    stack: ["XGBoost", "ExtraTrees", "Scikit-learn"],
  },
  {
    id: "data-framework",
    title: "Data Collection Framework",
    discipline: "ML Infrastructure",
    body: "Designed and led a framework that produced 20K+ validated samples — the backend application behind the collection, the validation workflow that kept it clean, and the training that kept the team consistent.",
    stack: ["Backend design", "Validation workflows", "Team training"],
  },
  {
    id: "dashboards",
    title: "Biomarker Monitoring Dashboards",
    discipline: "Data Applications",
    body: "Interactive dashboards in Python Dash that put model output and biomarker data in front of the people who needed to act on it, improving reporting and visual analysis workflows.",
    stack: ["Python Dash", "Plotly", "Pandas"],
  },
];
