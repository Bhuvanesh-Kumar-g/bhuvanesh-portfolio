// ─────────────────────────────────────────────────────────────────────────
// All editable portfolio content lives here. Change your info in this file
// only — components just render it.
// ─────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Bhuvanesh Kumar G",
  roles: ["AI Engineer", "Python Developer", "Machine Learning Enthusiast"],
  tagline:
    "I build agentic AI pipelines, computer vision systems, and natural-language-to-SQL tools that hold up against real data.",
  location: "Bengaluru, India",
  email: "bhuvanesh0305@gmail.com", // TODO: replace
  github: "https://github.com/Bhuvanesh-Kumar-g",
  linkedin: "https://www.linkedin.com/in/bhuvanesh-kumar-g-5b6a1129a/",
  resumeUrl: "/resume.pdf", // TODO: drop your resume PDF into /public as resume.pdf
  githubUsername: "Bhuvanesh-Kumar-g",
  cgpa: "8.57",
  degree: "B.E. in Artificial Intelligence & Machine Learning",
};

export const nav = [
  { id: "about", label: "about" },
  { id: "skills", label: "skills" },
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "research", label: "research" },
  { id: "achievements", label: "achievements" },
  { id: "contact", label: "contact" },
];

export const consoleDemo = {
  query: "Show me the top 5 customers by revenue this quarter",
  trace: ["INTENT", "SQL", "SAFETY", "VALIDATOR", "EXEC", "INSIGHT"],
  sql: `SELECT customer_name, SUM(order_total) AS revenue
FROM orders
WHERE order_date >= DATE_TRUNC('quarter', CURRENT_DATE)
GROUP BY customer_name
ORDER BY revenue DESC
LIMIT 5;`,
  result: [
    { name: "Orion Retail", revenue: "₹18.4L" },
    { name: "Vertex Foods", revenue: "₹14.9L" },
    { name: "Nimbus Labs", revenue: "₹12.2L" },
    { name: "Solace Health", revenue: "₹9.7L" },
    { name: "Halcyon Ind.", revenue: "₹8.1L" },
  ],
  insight:
    "Orion Retail leads by a wide margin this quarter — 24% ahead of the next account.",
};

export type SkillCategory = {
  label: string;
  eyebrow: string;
  skills: { name: string; level: number }[];
};

export const skillCategories: SkillCategory[] = [
  {
    label: "Programming",
    eyebrow: "// languages",
    skills: [
      { name: "Python", level: 92 },
      { name: "SQL", level: 88 },
      { name: "Java", level: 65 },
      { name: "C", level: 60 },
    ],
  },
  {
    label: "AI / ML",
    eyebrow: "// modeling",
    skills: [
      { name: "Machine Learning", level: 85 },
      { name: "Computer Vision (YOLOv8, OpenCV)", level: 88 },
      { name: "TensorFlow / Scikit-learn", level: 80 },
      { name: "LLMs & Agentic AI (Groq/LLaMA)", level: 90 },
      { name: "Prompt Engineering", level: 88 },
    ],
  },
  {
    label: "Backend & Data",
    eyebrow: "// systems",
    skills: [
      { name: "FastAPI / Flask", level: 88 },
      { name: "REST APIs", level: 85 },
      { name: "MySQL / SQL Server", level: 82 },
      { name: "MongoDB", level: 68 },
    ],
  },
  {
    label: "Tooling",
    eyebrow: "// workflow",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 62 },
      { name: "VS Code", level: 92 },
      { name: "Postman", level: 78 },
    ],
  },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    role: "Python Developer Intern",
    org: "Empulse Global",
    period: "2025 — 2026",
    highlights: [
      "Built an AI-powered database chatbot that turns natural language into SQL",
      "Designed prompt-engineering workflows for reliable query generation",
      "Shipped Flask backend services integrated with SQL Server",
      "Worked directly with production-shaped data, not toy datasets",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  badge?: string;
  tag: string;
  description: string;
  stack: string[];
  trace?: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "db-copilot",
    title: "Agentic Database Copilot",
    badge: "Flagship project",
    tag: "Agentic AI",
    description:
      "A six-agent pipeline that turns plain-English questions into safe, validated SQL — Intent, SQL Generator, Safety, Validator (with self-correction), Execution and Insight agents, each visible as a trace badge. Parses SQL dumps, Excel/CSV, and live MySQL, then renders results with Chart.js and a full schema explorer.",
    stack: ["FastAPI", "Groq / LLaMA", "MySQL", "Chart.js", "Python"],
    trace: ["INTENT", "SQL", "SAFETY", "VALIDATOR", "EXEC", "INSIGHT"],
    github: "https://github.com/Bhuvanesh-Kumar-g",
    featured: true,
  },
  {
    id: "cti-system",
    title: "AI Cyber Threat Intelligence System",
    badge: "🏆 1st Prize — College Exhibition",
    tag: "Security + CV",
    description:
      "A browser extension that flags malicious URLs and scans for deepfakes in real time, pairing classical detection heuristics with a deep-learning scanner. Took first place at the college project exhibition.",
    stack: ["Python", "OpenCV", "Deep Learning", "Browser Extension"],
    github: "https://github.com/Bhuvanesh-Kumar-g",
  },
  {
    id: "fake-news",
    title: "Fake News Detector",
    tag: "NLP",
    description:
      "Classifies news articles as real or fake using TF-IDF features and a Passive Aggressive classifier, served through a lightweight Flask app and backed by live headlines from NewsAPI.",
    stack: ["Flask", "TF-IDF", "Passive Aggressive Classifier", "NewsAPI"],
    github: "https://github.com/Bhuvanesh-Kumar-g",
  },
  {
    id: "colorizer",
    title: "AI Image & Video Colorizer",
    badge: "Published research",
    tag: "Computer Vision",
    description:
      "A Caffe-based CNN model that colorizes black-and-white photos and video, frame by frame, with temporal consistency handling for smoother motion. The underlying method is published research (see below).",
    stack: ["OpenCV", "Caffe", "CNN", "Video Processing"],
    github: "https://github.com/Bhuvanesh-Kumar-g",
  },
  {
    id: "drishti",
    title: "Drishti — Voice Navigation for the Visually Impaired",
    badge: "In progress",
    tag: "Accessibility",
    description:
      "A real-time voice navigation assistant combining YOLOv8 object detection, Whisper speech recognition, Groq/LLaMA reasoning and TTS output — scoped as a 2–3 week MVP, starting from a webcam prototype.",
    stack: ["YOLOv8", "Whisper", "Groq / LLaMA", "TTS", "FastAPI"],
    github: "https://github.com/Bhuvanesh-Kumar-g",
  },
];

export const research = {
  title:
    "Colorization of Black-and-White Videos Using Deep Learning with a Caffe-based CNN Model",
  venue: "IJRPR",
  year: "2025",
  summary:
    "Proposes a frame-wise colorization pipeline built on a Caffe CNN, with handling for temporal flicker across consecutive video frames — extending single-image colorization approaches into a usable video workflow.",
};

export const achievements = [
  { icon: "trophy", label: "1st Prize", detail: "College Project Exhibition" },
  { icon: "paper", label: "Published Research", detail: "IJRPR, 2025" },
  { icon: "grad", label: "8.57 CGPA", detail: "B.E. AI & ML" },
  { icon: "briefcase", label: "Internship", detail: "Python Developer, Empulse Global" },
];

// Rule-based FAQ data for the in-page assistant. No external API calls —
// works the moment you deploy, with no keys to configure.
export const assistantFacts: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["who", "about", "bhuvanesh", "yourself", "intro"],
    answer:
      "Bhuvanesh Kumar G is an AI Engineer and Python Developer with a B.E. in AI & ML (8.57 CGPA). He builds agentic AI pipelines, computer vision systems and NL-to-SQL tools, and is currently looking for Software Engineer / AI Engineer / Python Developer roles.",
  },
  {
    keywords: ["cti", "threat", "security", "cyber"],
    answer:
      "The AI Cyber Threat Intelligence System is a browser extension that detects malicious URLs and scans for deepfakes. It won 1st Prize at the college project exhibition.",
  },
  {
    keywords: ["ml", "machine learning", "cv", "computer vision", "yolo"],
    answer:
      "Computer vision work spans a YOLOv8-based project (Drishti) and a Caffe-CNN video colorizer with published research. On the ML side: TF-IDF + Passive Aggressive classification for fake news detection.",
  },
  {
    keywords: ["sql", "database", "copilot", "agent", "agentic"],
    answer:
      "The flagship project is an Agentic Database Copilot: six specialised agents (Intent, SQL Generator, Safety, Validator, Execution, Insight) that turn natural language into validated SQL, with a full FastAPI backend and Chart.js dashboard.",
  },
  {
    keywords: ["intern", "experience", "work", "job", "empulse"],
    answer:
      "Bhuvanesh interned as a Python Developer at Empulse Global, building an AI-powered database chatbot with SQL generation via LLMs and a Flask + SQL Server backend.",
  },
  {
    keywords: ["research", "paper", "publication", "ijrpr"],
    answer:
      "Published research: \"Colorization of Black-and-White Videos Using Deep Learning with a Caffe-based CNN Model,\" IJRPR, 2025.",
  },
  {
    keywords: ["contact", "email", "reach", "hire", "linkedin"],
    answer:
      "Best way to connect is via the contact form below, or directly on LinkedIn / GitHub — links are in the navbar and footer.",
  },
  {
    keywords: ["resume", "cv"],
    answer:
      "You can preview or download the resume from the Resume section further down the page.",
  },
  {
    keywords: ["drishti"],
    answer:
      "Drishti is a real-time voice navigation assistant for visually impaired users, combining YOLOv8, Whisper, Groq/LLaMA and text-to-speech — currently in active development as a 2–3 week MVP.",
  },
];

export const assistantFallback =
  "Good question — I don't have a canned answer for that yet. Try asking about the AI Database Copilot, the Cyber Threat Intelligence System, Drishti, the internship, or the published research.";
