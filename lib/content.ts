// All site content lives here. Edit this file to update the website.

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (path: string) => `${BASE_PATH}${path}`;

export const author = {
  name: "Ahmed Alfey Sani",
  avatar: "/images/sani.png",
  bio: "Software Engineering undergraduate at IUT. Researching LLM hallucination and NLP for low-resource languages.",
  location: "Dhaka, Bangladesh",
  employer: "Islamic University of Technology",
  email: "ahmedalfey@iut-dhaka.edu",
  links: {
    scholar: "https://scholar.google.com/citations?user=Qtlp6LYAAAAJ&hl=en",
    researchgate: "https://www.researchgate.net/profile/Ahmed-Sani-7",
    github: "https://github.com/AASani29",
    linkedin: "https://www.linkedin.com/in/ahmed-alfey-sani/",
  },
};

// Name variants that get bolded in author lists.
export const selfNames = ["Ahmed Alfey Sani", "Alfey Sani", "A. A. Sani"];

export const researchInterests = [
  "Hallucination detection and evaluation in large language models",
  "NLP for low-resource languages, with a focus on Bengali",
  "Parameter-efficient fine-tuning (QLoRA) for imbalanced classification",
  "LLM evaluation in high-stakes domains such as medicine",
  "Retrieval-augmented generation",
];

export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  note?: string;
  abstract: string;
  links?: { label: string; href: string }[];
};

export const publications: Publication[] = [
  {
    title:
      "One Framework to Diagnose Them All: A Stratified Benchmark for Bengali LLM Hallucination",
    authors: [
      "A. S. Sushmit",
      "S. E. S. Adib",
      "A. A. Sani",
      "A. Abrar",
      "M. M. O. Rashid",
      "et al. (19 authors)",
    ],
    venue: "Findings of the Association for Computational Linguistics: EACL 2027",
    year: "2027",
    note: "Accepted",
    abstract:
      "Alikbachan, a Bengali hallucination benchmark stratified by cultural distance, task type, and a 32-mode taxonomy. Evaluated across two phases: 2,516 test items and 5,000 gold-labeled items. Developed in conjunction with an open international competition that drew 222 teams and 3,566 submissions.",
  },
  {
    title:
      "BenHalluEval: A Multi-Task Hallucination Evaluation Framework for Large Language Models on Bengali",
    authors: [
      "Shefayat E Shams Adib",
      "Ahmed Alfey Sani",
      "Ekramul Alam Esham",
      "Ajwad Abrar",
      "Ishmam Tashdeed",
      "Md Taukir Azam Chowdhury",
    ],
    venue: "AACL-IJCNLP 2026",
    year: "2026",
    note: "Accepted",
    abstract:
      "The first dedicated hallucination benchmark for Bengali: 12,000 hallucinated candidates across twelve task-specific hallucination types, spanning generative QA, code-mixed QA, summarisation and reasoning. Introduces BenHalluScore, a dual-track calibration metric that jointly penalises false positives and missed hallucinations across seven evaluated LLMs.",
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2605.31483" }],
  },
  {
    title:
      "LinguIUTics at PsyDefDetect: Imbalance-Aware Fine-tuning of Qwen3-8B",
    authors: ["Alfey Sani"],
    venue: "BioNLP Workshop @ ACL 2026",
    year: "2026",
    note: "3rd place, all-class leaderboard",
    abstract:
      "Imbalance-aware QLoRA fine-tuning of Qwen3-8B for the PsyDefDetect shared task on psychological defense-mechanism classification, improving detection of underrepresented categories (+7.7 Macro-F1 over baseline).",
    links: [
      { label: "ACL Anthology", href: "https://aclanthology.org/2026.bionlp-2.18/" },
    ],
  },
  {
    title: "Combating Data Scarcity in Bangla Fake News Detection Using LLMs",
    authors: [
      "Alfey Sani",
      "Shefayat E Shams Adib",
      "Kazi Akib Zaoad",
      "Md Abdul Muqtadir",
      "Ajwad Abrar",
    ],
    venue: "ICSCA 2026",
    year: "2026",
    note: "Accepted",
    abstract:
      "LLM-based dataset augmentation for low-resource languages: zero-shot prompting and random subsampling with Gemma-3 significantly improve minority-class detection in Bangla fake-news classification.",
  },
  {
    title:
      "Assessing Large Language Models for Medical QA: Zero-Shot and LLM-as-a-Judge Evaluation",
    authors: ["Alfey Sani", "Shefayat E Shams Adib", "Ekramul Esham", "Ajwad Abrar"],
    venue: "ICCIT 2025",
    year: "2025",
    note: "Accepted",
    abstract:
      "Evaluation of modern LLMs on real-world medical queries across accuracy, safety, clarity, and clinical usefulness, using zero-shot and LLM-as-a-Judge methodologies.",
  },
];

export const education = [
  {
    degree: "B.Sc. in Software Engineering",
    school: "Islamic University of Technology (IUT), Gazipur, Bangladesh",
    period: "2022 – 2026 (expected)",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    school: "Dhaka College",
    period: "2021",
    detail: "GPA 5.00 / 5.00",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    school: "Ideal School and College",
    period: "2019",
    detail: "GPA 5.00 / 5.00",
  },
];

export const experience = [
  {
    role: "AI Engineer (Part-time)",
    org: "Intelligent Machines Limited",
    href: "https://intelmachines.ai/",
    period: "Feb 2026 – Present",
    location: "Dhaka, Bangladesh",
    points: [
      "Image-based share-of-shelf solution for bKash and Olympic.",
      "RetailOS: an in-house retail platform with field-force management and analytics.",
      "URewards (Unilever Bangladesh): shopper-digitization and field-force performance platform; role-based access, bulk-upload data pipelines, real-time KPI dashboards; TypeScript/TypeORM services with Redis + BullMQ queues.",
      "CholoJai: RAG-based travel-assistance platform; contributed from system architecture to frontend.",
    ],
  },
  {
    role: "Junior Software Engineer (Intern)",
    org: "Intelligent Machines Limited",
    href: "https://intelmachines.ai/",
    period: "Oct 2025 – Feb 2026",
    location: "Dhaka, Bangladesh",
    points: [
      "Full-stack development across products serviced to multinationals including Unilever and bKash.",
    ],
  },
  {
    role: "Intern, IT Section",
    org: "Development Initiative for Social Advancement (DISA)",
    href: "https://www.disabd.org/",
    period: "Jul 2024 – Sep 2024",
    location: "Dhaka, Bangladesh",
    points: [
      "Worked on microfinance systems and technology integration across the NGO's operations.",
    ],
  },
];

export const service = [
  {
    role: "Head of Creative Strategy",
    org: "IUT Computer Society",
    href: "https://iutcs.iutoic-dhaka.edu/",
    period: "Jan 2026 – Present",
    detail:
      "Leading creative direction for the society's content, publications, and social media.",
  },
];

export const honors = [
  {
    year: "2026",
    title: "3rd place (all-class) and 4th of 21 teams",
    event: "PsyDefDetect Shared Task, BioNLP @ ACL 2026",
  },
  {
    year: "2026",
    title: "Top 20 finalist, 4th place (Health category)",
    event: "MillionX National AI Build-A-Thon 2026",
  },
  {
    year: "2025",
    title: "Top 24 finalist out of 200+ teams",
    event: "KUET BitFest Hackathon 2025",
  },
  {
    year: "2024",
    title: "2nd runner-up, Dhaka divisional round",
    event: "Technocrats V.2 Hackathon (IIEC)",
  },
  {
    year: "2024",
    title: "Finalist, Code Catalyst refactoring contest",
    event: "IUT 11th ICT Fest",
  },
];

export const skills = [
  { group: "Languages", items: "Python, Java, C++, C, C#, JavaScript, TypeScript, Solidity" },
  { group: "ML / NLP", items: "PyTorch, TensorFlow, Hugging Face, LLM fine-tuning (QLoRA), RAG, FAISS" },
  { group: "Systems", items: "Spring Boot, Node.js, FastAPI, .NET, React, Next.js, React Native" },
  { group: "Data & Infra", items: "PostgreSQL, MongoDB, Redis, Neo4j, Docker, Kubernetes, AWS, Azure, GitHub Actions" },
];

export type Project = {
  title: string;
  year: string;
  summary: string;
  tech: string;
  image: string;
  github?: string;
  live?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    title: "Financial RAG Pipeline",
    year: "2024",
    summary:
      "Three-stage question-answering system over financial filings (10-K, 10-Q) using hybrid retrieval: BM25 sparse matching combined with SentenceTransformer dense search and FAISS re-ranking, evaluated through ablation studies.",
    tech: "Python, Sentence Transformers, FAISS, BM25, LangChain, Streamlit",
    image: "/images/rag.png",
    github: "https://github.com/AASani29/RAG-PipeLine-for-Financial-Data-",
    live: "https://ragpipelineforfinancialdatabysani.streamlit.app/",
  },
  {
    title: "NutriAI",
    year: "2026",
    summary:
      "Localized nutrition platform for Bangladesh combining market price fluctuations, weather-adjusted food spoilage models, the USDA FoodData API, OCR receipt scanning, and a Gemini-based assistant.",
    tech: "React, TypeScript, Node.js, PostgreSQL, Prisma, Gemini, BullMQ, Redis",
    image: "/images/nutriai.jpg",
    github: "https://github.com/AASani29/NutriAI",
    note: "Top 20 finalist, 4th place (Health), MillionX AI Build-A-Thon 2026",
  },
  {
    title: "SignAll",
    year: "2024",
    summary:
      "Computer-vision application that detects sign-language hand gestures from a webcam and translates them to text in real time.",
    tech: "Python, FastAPI, OpenCV, MediaPipe, PyTorch",
    image: "/images/signall.png",
    github: "https://github.com/hasin023/sign-all_DP1",
  },
  {
    title: "Blingo",
    year: "2024",
    summary:
      "Bengali language-learning platform with RAG-based tutoring and automated phonetics evaluation for second-language learners.",
    tech: "React, Node.js, RAG, Bengali NLP, Vector DB",
    image: "/images/blingo.png",
    github: "https://github.com/AASani29/Blingo",
    live: "https://blingo.onrender.com/",
  },
  {
    title: "SoulAce",
    year: "2024",
    summary:
      "Mental-health platform providing questionnaire-based assessments, sentiment analysis, and LLM-generated coping recommendations.",
    tech: "React, Node.js, Express, MongoDB, Redux",
    image: "/images/Soulace.png",
    github: "https://github.com/AASani29/Soulace",
    live: "https://soulace.onrender.com/",
  },
  {
    title: "TicketDaata",
    year: "2026",
    summary:
      "Ticket resale marketplace built as Spring Boot microservices on Kubernetes, with horizontal pod autoscaling, RabbitMQ event-driven synchronization, CI/CD via GitHub Actions, and Prometheus/Grafana monitoring.",
    tech: "Java, Spring Boot, Spring Cloud Gateway, Kubernetes, RabbitMQ, MongoDB",
    image: "/images/ticketdaata.jpg",
    github: "https://github.com/AASani29/TicketDaata",
  },
  {
    title: "KalKorbo",
    year: "2025",
    summary:
      "Real-time collaborative issue tracker with voice commands mapped to Kanban actions and live multi-user presence.",
    tech: "React, TypeScript, Supabase, PostgreSQL, WebSockets",
    image: "/images/IMG-20260106-WA0011(1).jpg",
    github: "https://github.com/AASani29/KalKorbo",
    live: "https://kalkorbo.netlify.app",
  },
  {
    title: "TaskLumina",
    year: "2024",
    summary:
      "Task prioritizer and automated scheduler with Spring Boot services and NLP-assisted task parsing.",
    tech: "Java, Spring Boot, PostgreSQL, NLP",
    image: "/images/tasklumina.png",
    github: "https://github.com/AASani29/JavaFest-TaskLumina",
  },
  {
    title: "MediEase",
    year: "2024",
    summary:
      "Hospital management system covering digital medical records, appointment scheduling, and role-based staff administration.",
    tech: "Next.js, TypeScript, Node.js, PostgreSQL",
    image: "/images/mediease.png",
    github: "https://github.com/hasin023/MediEase",
  },
  {
    title: "EXPENSIO",
    year: "2025",
    summary:
      "Offline-first mobile expense tracker with biometric authentication, multi-currency support, and encrypted local storage.",
    tech: "React Native, Expo, TypeScript, SQLite",
    image: "/images/expensio.png",
    github: "https://github.com/AASani29/expensio",
  },
  {
    title: "Daekho",
    year: "2025",
    summary:
      "Movie discovery app with personalized watchlists, genre filters, and Firebase cloud sync.",
    tech: "React Native, Expo, TypeScript, Firebase, TMDB API",
    image: "/images/Daekho.png",
    github: "https://github.com/AASani29/Daekho",
  },
];
