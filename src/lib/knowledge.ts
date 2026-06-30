// Structured knowledge base extracted from Atman's resume.
// Acts as the source of truth for the (currently rule-based) chatbot.
// When the Python RAG service is wired in, this same data can seed the index.

export const profile = {
  name: "Atman Pattanaik",
  firstName: "Atman",
  title: "AI Engineer",
  tagline: "Computer Science undergrad building hybrid ML/DL systems, LLM apps & scalable backends.",
  location: "Vellore, India",
  email: "atmanp.2004@gmail.com",
  phone: "+91 8917344169",
  links: {
    github: "https://github.com/Weirdo2004",
    linkedin: "https://www.linkedin.com/in/atman-pattanaik",
    email: "mailto:atmanp.2004@gmail.com",
  },
  summary:
    "Computer Science undergraduate with hands-on experience in hybrid ML/DL models, LLM integration, RESTful API development, and backend system design. I love turning research-y ideas into scalable, cross-platform products using Flutter, Firebase, AWS and cloud services.",
};

export const education = {
  school: "Vellore Institute of Technology (VIT)",
  degree: "B.Tech in Computer Science",
  period: "Aug 2023 – Present",
  gpa: "8.78 / 10",
  coursework: [
    "Data Structures & Algorithms",
    "Design & Analysis of Algorithms",
    "Object-Oriented Programming",
    "Operating Systems",
    "Computer Networks",
    "Artificial Intelligence",
    "DBMS (SQL)",
    "Cloud (AWS)",
    "Probability & Statistics",
  ],
};

export const experience = [
  {
    role: "Mobile App Developer Intern",
    company: "Braincell Infotech Pvt. Ltd",
    period: "Dec 2025 – Present",
    points: [
      "Designed & integrated 4 RESTful APIs for authentication, CRUD and role-based access control — cutting app response time by 30%.",
      "Built 2 CRM and 2 ERP apps in Flutter with Firebase (Auth, Firestore) and Supabase (relational schema, OTP auth).",
      "Refined UI/UX from feedback of 20+ beta testers, boosting usability and engagement.",
    ],
  },
];

export type Project = {
  name: string;
  period: string;
  blurb: string;
  highlights: string[];
  tags: string[];
  github: string;
  award?: string;
};

export const projects: Project[] = [
  {
    name: "Hybrid ML/DL Chronic Disease Deterioration Prediction",
    period: "Aug 2025 – Sept 2025",
    blurb:
      "Predicts deterioration in chronic-disease patients by fusing classic ML with deep learning, then explains it in plain English with an LLM.",
    highlights: [
      "Built & deployed 4 hybrid models on 10,000+ patient records using 30–180 days of vital data.",
      "Combined XGBoost (ML) with LSTM (DL) for temporal signal modeling.",
      "Integrated an LLM for contextual summaries from real-time environment & activity factors.",
      "Hit a peak prediction accuracy of 91%.",
    ],
    tags: ["XGBoost", "LSTM", "LLM", "Healthcare", "Python"],
    github: "https://github.com/Weirdo2004",
  },
  {
    name: "Persona-Driven Document Summarizer",
    period: "Jun 2025 – July 2025",
    blurb:
      "An offline AI pipeline that extracts, ranks and summarizes the most relevant PDF sections for a given persona & task — in under 10 seconds.",
    highlights: [
      "3-stage offline pipeline with Python, PyMuPDF, SentenceTransformers and TextRank.",
      "Outputs structured JSON with per-section relevance scores.",
      "Fully containerized with Docker for reproducible runs.",
    ],
    tags: ["NLP", "SentenceTransformers", "PyMuPDF", "Docker", "RAG"],
    github: "https://github.com/Weirdo2004",
  },
  {
    name: "Kaksha — Smart Classroom",
    period: "Feb 2024 – Apr 2024",
    blurb:
      "A smart-classroom app that kills proxy attendance and automates grading. Google Solutions Challenge finalist among 1000+ projects.",
    highlights: [
      "Flutter app with BLE + Face Authentication — reduced proxy attendance by 95%.",
      "Automated grading via Google Vision + a fine-tuned LLM API — 40% faster grading.",
      "Personalized learning using RAG, vector databases and embeddings.",
    ],
    tags: ["Flutter", "RAG", "Computer Vision", "Vector DB", "BLE"],
    github: "https://github.com/Weirdo2004",
    award: "🏆 Google Solutions Challenge — Finalist (1000+ projects)",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C / C++", "Python", "Java"] },
  {
    group: "Machine Learning",
    items: ["TensorFlow", "Scikit-Learn", "XGBoost", "LSTM", "LLMs", "RAG", "Embeddings"],
  },
  { group: "Frameworks", items: ["Flutter", "React"] },
  { group: "Cloud & DevOps", items: ["Firebase", "Docker", "GCP", "AWS"] },
  { group: "Concepts", items: ["AI / ML", "LLMs", "Computer Vision", "APIs", "Data Analysis"] },
];

export const leadership = [
  {
    role: "Sponsorship & Outreach Lead",
    period: "Apr 2025 – Present",
    detail: "Led a team of 20+ students and ran outreach to 1,000+ companies for sponsorship initiatives.",
  },
];

export const certificates = [
  "Machine Learning Specialization — DeepLearning.AI & Stanford University",
];

export const funFacts = [
  "I'm a hackathon person at heart — Kaksha made it to the Google Solutions Challenge finals out of 1000+ projects. 🏆",
  "I like building things that feel like magic: an LLM that explains a patient's health, a doc that reads itself, a classroom that takes its own attendance.",
  "My GitHub handle is Weirdo2004 — yes, embracing the weird. 😎",
  "I once led outreach to 1,000+ companies for sponsorships. Cold emails don't scare me.",
];
