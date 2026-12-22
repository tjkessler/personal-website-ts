import type { Project } from "./types";

/** All projects. `featured: true` items appear on home Selected Work (in array order). */
export const projects: Project[] = [
  {
    id: "cognitive-chemistry-labs",
    title: "Cognitive Chemistry Labs",
    summary:
      "A computational chemistry and drug discovery platform for academia and small and mid-sized research companies, offering more than 100 tools and 40 ready-made workflows for problems such as virtual screening, biologics design, and reaction engineering.",
    role: "Working with a team of scientists and mathematicians, engineered the serverless compute platform and built the full-stack web application (TypeScript frontend, FastAPI backend), including user accounts, subscription billing, and automated testing and deployment.",
    tech: ["TypeScript", "FastAPI", "Supabase", "Modal", "Stripe"],
    pillars: ["fullstack", "scientific"],
    category: "industry",
    featured: true,
    url: "https://cognichem.com",
  },
  {
    id: "scepter",
    title:
      "SCEPTER: Strategic Chaos Engine for Planning, Tactics, Experimentation and Resiliency (DARPA)",
    summary:
      "A DARPA program developing AI-driven analytic engines that generate and validate novel military strategies in trusted simulation environments.",
    role: "Created goal-oriented agents that autonomously discover courses of action (COAs) as a Research Engineer at AIMdyn, and devised algorithms to manage growth of the state-action space, achieving scenario exploration speeds up to 100,000x real-time.",
    tech: ["Agents", "MLOps", "MLflow", "CI/CD"],
    pillars: ["ml"],
    category: "industry",
    featured: true,
    url: "https://www.darpa.mil/research/programs/scepter-strategic-chaos",
  },
  {
    id: "symbotic-utility-bot",
    title: "Symbotic Utility Bot Competition",
    summary:
      "The inaugural Symbotic Utility Bot Competition brought together college teams from the greater Boston area to tackle a real-world robotics challenge in collaboration with Symbotic engineers. The University of Massachusetts Lowell team won 1st prize, with Worcester Polytechnic Institute (WPI) and University of New Hampshire placing 2nd and 3rd, respectively.",
    role: "Software engineering for the first-place UMass Lowell team.",
    tech: ["Robotics"],
    pillars: ["scientific"],
    category: "industry",
    url: "https://www.linkedin.com/posts/symbotic_at-symbotic-we-just-closed-the-first-symbotic-activity-6399302319023886336-9l0j/",
  },
  {
    id: "project-starfish",
    title: "Project Starfish",
    summary:
      "Inspired by the regenerative abilities of starfish, our multidisciplinary team designed and built a low-cost, 3D-printed prosthetic hand to help level the field for people with disabilities. The prototype uses forearm muscle sensors, a Raspberry Pi for signal processing, and motors to control finger movement. Project Starfish won first prize in the 2016 UMass Lowell Francis College of Engineering Prototyping Competition, and the Innovative Technology Solution award at the 2017 UMass Lowell DifferenceMaker 50K Idea Challenge.",
    role: "Software engineering and machine learning.",
    tech: ["Raspberry Pi", "Sensors", "3D printing"],
    pillars: ["scientific"],
    category: "industry",
    url: "https://www.uml.edu/engineering/research/engineering-solutions/student-research.aspx",
  },
  {
    id: "padelpy",
    title: "PaDELPy",
    summary:
      "A Python wrapper for PaDEL-Descriptor that makes molecular descriptor and fingerprint calculation accessible from Python workflows, with more than 50,000 PyPI downloads a month and 200 GitHub stars.",
    role: "Creator and maintainer since 2019, originally at the UMass Lowell Energy & Combustion Research Laboratory.",
    tech: ["Python", "Cheminformatics"],
    pillars: ["scientific"],
    category: "package",
    featured: true,
    github: "https://github.com/ecrl/padelpy",
  },
  {
    id: "ecnet",
    title: "ECNet",
    summary:
      "An open-source Python package for predicting fuel properties, such as cetane number and yield sooting index, from molecular structure using QSPR descriptors and neural networks.",
    role: "Creator and lead developer since 2017, and first author of the accompanying Journal of Open Source Software paper.",
    tech: ["Python", "PyTorch", "QSPR"],
    pillars: ["ml", "scientific"],
    category: "package",
    featured: true,
    github: "https://github.com/ecrl/ecnet",
    doi: "10.21105/joss.00401",
  },
  {
    id: "koopman-graph",
    title: "KoopmanGraph",
    summary:
      "Topology-aware Koopman autoencoders for forecasting and analyzing networked dynamics.",
    tech: ["Python", "PyTorch", "PyTorch Geometric"],
    pillars: ["ml", "scientific"],
    category: "package",
    github: "https://github.com/tjkessler/KoopmanGraph",
  },
  {
    id: "historical-figure-chatbot",
    title: "Historical figure chatbot",
    summary:
      "A full-stack app to chat with AI personas of historical figures. FastAPI backend, React frontend, SQLite DB, and support for custom personas. Modern UI and conversation history.",
    tech: ["FastAPI", "React", "SQLite"],
    pillars: ["fullstack", "ml"],
    category: "package",
    github: "https://github.com/tjkessler/historical-figure-chatbot",
  },
  {
    id: "llm-fine-tuning",
    title: "LLM fine-tuning",
    summary:
      "Fine-tuning and testing language models (BERT, GPT-2) on open-access journal articles, with scripts for data prep, model training, and a web app for interactive demos.",
    tech: ["BERT", "GPT-2", "Python"],
    pillars: ["ml"],
    category: "package",
    github: "https://github.com/tjkessler/llm-fine-tuning",
  },
  {
    id: "rag-demo",
    title: "RAG system demo",
    summary:
      "A demo Retrieval-Augmented Generation (RAG) project with a FastAPI backend (ChromaDB, GPT-2) and a React frontend for document ingestion and question answering.",
    tech: ["FastAPI", "ChromaDB", "GPT-2", "React"],
    pillars: ["fullstack", "ml"],
    category: "package",
    github: "https://github.com/tjkessler/rag-demo",
  },
];

/** Home Selected Work (array order). */
export const featuredProjects = projects.filter((p) => p.featured);

/** Full `/projects` industry & applied work list. */
export const industryProjects = projects.filter(
  (p) => p.category === "industry",
);

/** Full `/projects` software repositories list. */
export const packageProjects = projects.filter((p) => p.category === "package");
