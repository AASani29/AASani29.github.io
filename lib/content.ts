// All site content lives here. Edit this file to update the website.

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (path: string) => `${BASE_PATH}${path}`;

export const author = {
  name: "Ahmed Alfey Sani",
  avatar: "/images/sani.png",
  bio: "Software Engineer researching LLM hallucination and NLP for low-resource languages. Seeking Master's and PhD opportunities.",
  location: "Dhaka, Bangladesh",
  employer: "B.Sc. SWE, IUT (2026)",
  email: "ahmedalfey@iut-dhaka.edu",
  links: {
    scholar: "https://scholar.google.com/citations?user=Qtlp6LYAAAAJ&hl=en",
    researchgate: "https://www.researchgate.net/profile/Ahmed-Sani-7",
    github: "https://github.com/AASani29",
    linkedin: "https://www.linkedin.com/in/ahmed-alfey-sani/",
  },
};

// Name variants that get bolded in author lists. A trailing "†" marks
// equal contribution and is rendered as a superscript.
export const selfNames = ["A. A. Sani"];

export const researchInterests = [
  {
    area: "Low-resource and code-mixed NLP",
    detail: "Bengali benchmarks, Bangla–English code-mixed text, and data scarcity.",
  },
  {
    area: "Hallucination detection and LLM evaluation",
    detail:
      "benchmark design, calibrated metrics, LLM-as-a-judge, and domain evaluation (medical QA).",
  },
  {
    area: "Mental health NLP",
    detail:
      "psychological defense mechanism classification and applied mental health platforms.",
  },
  {
    area: "Efficient adaptation of LLMs and synthetic data generation",
    detail:
      "QLoRA fine-tuning, class imbalance, and LLM-based synthetic data augmentation.",
  },
  {
    area: "Retrieval-augmented generation",
    detail: "hybrid retrieval, ablation-based evaluation, and production RAG systems.",
  },
  {
    area: "Applied vision and multimodal systems",
    detail: "object detection for retail, gesture recognition, and OCR.",
  },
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
      "BenHalluEval: A Multi-Task Hallucination Evaluation Framework for Large Language Models on Bengali",
    authors: [
      "S. E. S. Adib†",
      "A. A. Sani†",
      "E. A. Esham",
      "A. Abrar",
      "I. Tashdeed",
      "M. T. A. Chowdhury",
    ],
    venue: "AACL-IJCNLP 2026",
    year: "2026",
    note: "Accepted · Undergraduate thesis",
    abstract:
      "The first dedicated Bengali hallucination benchmark: four tasks, 12,000 hallucinated candidates, and twelve hallucination types, annotated by three native speakers (Fleiss' κ = 0.911–0.926). Introduces BenHalluScore, a dual-track calibration metric that jointly penalises false positives and missed hallucinations.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2605.31483" },
      { label: "PDF", href: "https://arxiv.org/pdf/2605.31483" },
    ],
  },
  {
    title:
      "One Framework to Diagnose Them All: A Stratified Benchmark for Bengali LLM Hallucination",
    authors: [
      "A. S. Sushmit",
      "S. E. S. Adib",
      "…",
      "A. A. Sani",
      "…",
      "A. Abrar",
      "…",
      "M. M. O. Rashid (19 authors)",
    ],
    venue: "Findings of the Association for Computational Linguistics: EACL 2027",
    year: "2027",
    note: "Accepted",
    abstract:
      "Alikbachan, a Bengali hallucination benchmark stratified by cultural distance, task type, and a 32-mode taxonomy, evaluated in two phases: 2,516 test items and 5,000 gold-labeled items. An accompanying open competition drew 222 teams and 3,566 submissions.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2611.26336" },
      { label: "PDF", href: "https://arxiv.org/pdf/2611.26336" },
    ],
  },
  {
    title:
      "LinguIUTics at PsyDefDetect: Iterative Imbalance-Aware Fine-tuning of Qwen3-8B for Psychological Defense Mechanism Classification",
    authors: ["S. Adib†", "A. A. Sani†", "M. H. Alif", "A. Abrar"],
    venue: "Proceedings of the BioNLP 2026 Shared Tasks, pp. 123–131",
    year: "2026",
    note: "3rd place (all-class)",
    abstract:
      "QLoRA fine-tuning of Qwen3-8B with grouped stratified cross-validation, minority-class augmentation, and logit-bias tuning. Macro-F1 of 0.3917, +7.7 points over the baseline; 3rd place on the all-class leaderboard and 4th of 21 teams on the positive-class leaderboard.",
    links: [
      { label: "ACL Anthology", href: "https://aclanthology.org/2026.bionlp-2.18/" },
    ],
  },
  {
    title:
      "Addressing Data Scarcity in Bangla Fake News Detection: An LLM-Based Dataset Augmentation Approach",
    authors: ["A. A. Sani", "K. A. Zaoad", "S. E. S. Adib", "M. A. Muqtadir", "A. Abrar"],
    venue: "ICSCA 2026 (ACM), pp. 174–182",
    year: "2026",
    abstract:
      "Gemma-3-27B-IT generates synthetic Bangla news that is filtered for semantic quality, raising fake-news F1 from 0.85 to 0.88. We release 4,545 synthetic samples and our code.",
    links: [{ label: "ACM DL", href: "https://dl.acm.org/doi/10.1145/3801619.3801644" }],
  },
  {
    title:
      "Assessing Large Language Models for Medical QA: Zero-Shot and LLM-as-a-Judge Evaluation",
    authors: ["S. E. S. Adib", "A. A. Sani", "E. A. Esham", "A. Abrar", "T. M. Chowdhury"],
    venue: "ICCIT 2025 (IEEE), pp. 3081–3086",
    year: "2025",
    abstract:
      "A zero-shot comparison of five LLMs on 38,000 iCliniq medical QA pairs, scored with BLEU, ROUGE, and LLM-as-a-judge evaluation.",
    links: [{ label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11491589" }],
  },
];

export type Education = {
  degree: string;
  school: string;
  period: string;
  detail?: string;
  thesis?: string;
  supervisor?: string;
};

export const education: Education[] = [
  {
    degree: "B.Sc. in Software Engineering",
    school: "Islamic University of Technology (IUT), Dhaka, Bangladesh",
    period: "Aug 2022 – Oct 2026",
    detail: "CGPA 3.65 / 4.00",
    thesis:
      "BenHalluEval: a Bengali hallucination benchmark for LLMs (accepted at AACL-IJCNLP 2026)",
    supervisor: "Tareque Mohmud Chowdhury, Assistant Professor, Dept. of CSE, IUT",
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
    role: "AI Engineer (Part-time), Feb – Aug 2026; Junior Software Engineer (Intern), Oct 2025 – Feb 2026",
    org: "Intelligent Machines Limited",
    href: "https://intelmachines.ai/",
    period: "Oct 2025 – Aug 2026",
    location: "Dhaka, Bangladesh",
    points: [
      "Built a RAG chatbot backend for a travel platform (FastAPI, LangGraph, Qdrant, Supabase), now in production use by the client.",
      "Worked on a share-of-shelf computer vision system (YOLO, PyTorch, OpenCV) for bKash and Olympic: trained and evaluated detection models, improved the annotation pipeline, and deployed on AWS.",
      "Built backend and frontend modules for URewards (Unilever Bangladesh), a field-force platform with 600+ users (Node.js, TypeScript, PostgreSQL, Next.js).",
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
    role: "Head of Creative Strategies",
    org: "IUT Computer Society",
    href: "https://iutcs.iutoic-dhaka.edu/",
    period: "2024 – Sep 2026",
    detail:
      "Led the creative team for the IUT 12th ICT Fest 2026 and for society events over two years.",
  },
];

// Order matters: the About page shows the first three and hides the rest
// behind a "Show more" button.
export const honors = [
  {
    year: "2026",
    title: "3rd place (all-class leaderboard), 4th of 21 teams (positive-class)",
    event: "PsyDefDetect Shared Task, BioNLP @ ACL 2026",
  },
  {
    year: "2026",
    title: "Top 20 finalist and 4th place (Health)",
    event: "MillionX National AI Build-A-Thon 2026",
  },
  {
    year: "2024",
    title: "2nd runner-up, Dhaka divisional round",
    event: "Technocrats V.2 Hackathon (IIEC)",
  },
  {
    year: "2025",
    title: "Top 24 finalist among 200+ teams",
    event: "KUET BitFest Hackathon 2025",
  },
  {
    year: "2024",
    title: "Finalist, Code Catalyst Refactoring Contest",
    event: "IUT 11th ICT Fest",
  },
];

export const certifications = [
  {
    title: "Machine Learning Specialization",
    issuer: "DeepLearning.AI (Coursera)",
    year: "2025",
    href: "https://coursera.org/share/900f2be238ab9a35c6d130f49016f29b",
  },
];

export const skills = [
  {
    group: "NLP and LLMs",
    items:
      "Qwen3, Gemma, Llama; QLoRA fine-tuning; prompting; LLM-as-a-judge evaluation; synthetic data augmentation; RAG (LangChain, LangGraph, FAISS, Qdrant)",
  },
  {
    group: "ML and evaluation",
    items:
      "PyTorch, TensorFlow, scikit-learn; cross-validation; class-imbalance handling; F1, BLEU, ROUGE, Fleiss' κ",
  },
  {
    group: "Programming",
    items:
      "Python, Pandas, NumPy, SQL, Java, C++, TypeScript, FastAPI, Node.js, Docker, Git, Linux, AWS",
  },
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
      "Three-stage question answering over financial filings (10-K, 10-Q), progressing from dense to hybrid retrieval with query optimization: BM25 sparse matching combined with SentenceTransformer dense search and FAISS re-ranking. Each stage was compared in an ablation study.",
    tech: "Python, Sentence Transformers, FAISS, BM25, LangChain, Streamlit",
    image: "/images/rag.png",
    github: "https://github.com/AASani29/RAG-PipeLine-for-Financial-Data-",
    live: "https://ragpipelineforfinancialdatabysani.streamlit.app/",
  },
  {
    title: "NutriAI",
    year: "2026",
    summary:
      "Budget-aware diet recommendations for Bangladesh combining market price fluctuations, weather-adjusted food spoilage alerts, the USDA FoodData API, OCR receipt scanning, and LLM APIs. Built as a team.",
    tech: "React, TypeScript, Node.js, PostgreSQL, Prisma, Gemini, BullMQ, Redis",
    image: "/images/nutriai.jpg",
    github: "https://github.com/AASani29/NutriAI",
    note: "Top 20 finalist, 4th place (Health), MillionX AI Build-A-Thon 2026",
  },
  {
    title: "SoulAce: Mental Health Platform",
    year: "2024",
    summary:
      "Mental health platform with authentication, personalized profiles, progress tracking, community features, and AI-powered recommendations through third-party APIs; React and Redux frontend on a Node.js/Express/MongoDB backend, deployed on Render.",
    tech: "React, Redux, Node.js, Express, MongoDB",
    image: "/images/Soulace.png",
    github: "https://github.com/AASani29/Soulace",
    live: "https://soulace.onrender.com/",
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
