// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Devi Sree Honne",
  handle: "devhonne",
  roles: [
    "AI/ML Researcher",
    "Computer Vision",
    "TinyML on tiny hardware",
    "Quantum ML Explorer",
    "Agentic AI Builder",
  ],
  tagline: "Final-year B.Tech CSE (AI & ML) · SRM University AP",
  location: "Andhra Pradesh, India",
  email: "devisreehonne@gmail.com",
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/devhonne",
    linkedin: "https://www.linkedin.com/in/devisreehonne",
  },
};

export const highlights = [
  { value: "1", label: "Published patent application" },
  { value: "1", label: "Research paper (SASIGD 2026)" },
  { value: "2", label: "Research internships" },
  { value: "8.14", label: "CGPA at SRM University AP" },
];

export const about = [
  "I build AI that has to work in the real world: <strong>reading number plates from noisy traffic video</strong>, <strong>spotting crop pests on a microcontroller with no cloud</strong>, and <strong>detecting network intrusions with quantum circuits</strong>.",
  "I'm a final-year <strong>B.Tech Computer Science (AI & ML)</strong> student at SRM University AP. Lately I spend most of my time on <strong>agentic AI</strong> with LangGraph, LangChain and RAG, and on turning experiments into <strong>papers, patents and prototypes</strong> people can use.",
];

export const techStack = [
  { name: "Python", icon: "SiPython", color: "#3776AB" },
  { name: "Java", icon: "FaJava", color: "#E76F00" },
  { name: "SQL", icon: "FaDatabase", color: "#4479A1" },
  { name: "C++", icon: "SiCplusplus", color: "#00599C" },
  { name: "LangChain", icon: "SiLangchain", color: "currentColor" },
  { name: "LangGraph", icon: "SiLanggraph", color: "currentColor" },
  { name: "Gemini", icon: "SiGooglegemini", color: "#8E75B2" },
  { name: "OpenCV", icon: "SiOpencv", color: "#5C3EE8" },
  { name: "YOLO", icon: "SiYolo", color: "currentColor" },
  { name: "scikit-learn", icon: "SiScikitlearn", color: "#F7931E" },
  { name: "Qiskit", icon: "SiQiskit", color: "#6929C4" },
  { name: "Arduino", icon: "SiArduino", color: "#00878F" },
  { name: "FastAPI", icon: "SiFastapi", color: "#009688" },
  { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169E1" },
  { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
  { name: "Streamlit", icon: "SiStreamlit", color: "#FF4B4B" },
  { name: "React", icon: "SiReact", color: "#149ECA" },
  { name: "Docker", icon: "SiDocker", color: "#2496ED" },
  { name: "Git", icon: "SiGit", color: "#F05032" },
  { name: "GitHub", icon: "SiGithub", color: "currentColor" },
];

export const research = {
  paper: {
    title: "SafeHold SOS: An AI-Ready Privacy-Aware Safety Alert System for Women",
    venue: "SASIGD 2026 · CBIT",
    date: "August 2026",
    role: "Third Author",
    points: [
      "iOS emergency-assistance prototype built with SwiftUI, Core Location and AVFoundation, designed privacy-first.",
      "AI audio-distress classification on the ESC-50 environmental sound dataset.",
      "Core ML sound classifier reached 87.36% accuracy on the held-out test split.",
    ],
  },
  patent: {
    title: "TinyML-Based Pest Detection System",
    status: "Published Patent Application",
    number: "IN-202641108206",
    summary: "Low-power pest detection designed for resource-constrained embedded hardware.",
  },
};

export const experience = [
  {
    org: "SRM University AP",
    role: "Research Intern · Automatic Number Plate Recognition",
    period: "Aug 2025 — Dec 2025",
    points: [
      "Recognized vehicle number plates from traffic footage using computer vision and OCR.",
      "Investigated recognition errors under varying image and video conditions.",
      "Built a YOLO detector with a hybrid EasyOCR + Tesseract pipeline, logging results for e-challan workflows.",
    ],
    tags: ["Computer Vision", "YOLO", "OCR"],
  },
  {
    org: "SRM University AP",
    role: "Summer Research Intern · TinyML Pest Detection",
    period: "May 2025 — Jul 2025",
    points: [
      "Explored lightweight pest image classification for resource-constrained embedded hardware.",
      "Worked with an Arduino Nano 33 BLE and camera hardware for on-device inference.",
      "The work became a published patent application (IN-202641108206).",
    ],
    tags: ["TinyML", "Arduino", "Edge AI"],
  },
  {
    org: "Qiskit Fall Fest 2026",
    role: "Registration Cell Head · SRM University AP",
    period: "2026",
    points: ["Managed participant registrations and supported event coordination for the quantum computing fest."],
    tags: ["Leadership", "Quantum"],
  },
];

export const education = [
  { school: "SRM University AP", detail: "B.Tech, Computer Science & Engineering (AI & ML)", score: "CGPA 8.14", years: "2023 — 2027" },
  { school: "Narayana Junior College, Tirupati", detail: "Intermediate", score: "97.8%", years: "2021 — 2023" },
  { school: "Z.P. High School, Gangavaram", detail: "SSC", score: "94.83%", years: "2020 — 2021" },
];

export const certifications = [
  { name: "Oracle Certified Professional: Java SE 17 Developer", issuer: "Oracle" },
  { name: "MongoDB Developer Learning Path", issuer: "MongoDB" },
];

// cover: [from, to] gradient colours for the generated project cover
export const projects = [
  {
    title: "Multi-Agent AI Research Assistant",
    blurb: "Evidence-grounded multi-agent assistant for literature analysis, with persistent memory and real-time streaming over Server-Sent Events.",
    categories: ["AI"],
    stack: ["LangGraph", "Gemini", "RAG", "ChromaDB", "FastAPI", "PostgreSQL", "React"],
    repo: "https://github.com/devhonne/multi-agent-ai-research-intelligence-assistant",
    icon: "Bot",
    cover: ["#1f1530", "#6b2a5c"],
    featured: true,
  },
  {
    title: "QML Network Anomaly Detection",
    blurb: "8-qubit quantum autoencoder with quantum-classical score fusion for network intrusion detection on NSL-KDD. Undergraduate research (UROP).",
    categories: ["Quantum", "Research"],
    stack: ["Qiskit", "Quantum ML", "Python", "NSL-KDD"],
    repo: null,
    private: true,
    icon: "Atom",
    cover: ["#0f1736", "#3b2f7a"],
    featured: true,
  },
  {
    title: "ANPR: Number Plate Recognition",
    blurb: "Detects plates in traffic video with YOLO and reads them with a hybrid EasyOCR + Tesseract pipeline, overlaying results and logging to CSV.",
    categories: ["Computer Vision", "Research"],
    stack: ["YOLO", "EasyOCR", "Tesseract", "OpenCV", "Python"],
    repo: "https://github.com/devhonne/ANPR",
    icon: "ScanLine",
    cover: ["#16222e", "#1f5c63"],
    featured: true,
  },
  {
    title: "TinyML Pest Detection",
    blurb: "Offline pest classification on an Arduino Nano 33 BLE with a camera module. The work behind a published patent application.",
    categories: ["Edge AI", "Research"],
    stack: ["TinyML", "Arduino", "C/C++", "Python"],
    repo: "https://github.com/devhonne/Summer-Internship-2025",
    icon: "Bug",
    cover: ["#13261b", "#3e6b2c"],
    featured: true,
  },
  {
    title: "Research Paper Assistant (RAG)",
    blurb: "Ask questions across a set of research papers and get answers cited to the exact paper and page, or an honest \"I don't know\".",
    categories: ["AI"],
    stack: ["RAG", "LLMs", "Vector search", "Python"],
    repo: "https://github.com/devhonne/rag-research-assistant",
    icon: "BookOpenText",
    cover: ["#2a1b14", "#8a4b2a"],
  },
  {
    title: "Text-to-SQL Business Analyst",
    blurb: "Plain-English questions become validated, safely executed SQL, and the generated query is always shown so results can be checked.",
    categories: ["AI", "Data"],
    stack: ["LLMs", "SQL", "Python"],
    repo: "https://github.com/devhonne/text-to-sql-analyst",
    icon: "DatabaseZap",
    cover: ["#141c2b", "#2d4a86"],
  },
  {
    title: "Smart Route Finder",
    blurb: "City road networks as weighted graphs: Dijkstra and A* routing in C++, plus a scikit-learn model that predicts travel time.",
    categories: ["Engineering"],
    stack: ["C++", "Dijkstra", "A*", "scikit-learn"],
    repo: "https://github.com/devhonne/SmartRouteFinder",
    icon: "Route",
    cover: ["#1d1a2c", "#4d3f8f"],
  },
  {
    title: "E-Commerce BI Dashboard",
    blurb: "End-to-end business-intelligence dashboard with ETL pipelines, interactive analytics and customer segmentation.",
    categories: ["Data"],
    stack: ["Python", "PostgreSQL", "SQL", "Streamlit", "Plotly"],
    repo: "https://github.com/devhonne/ecommerce-business-intelligence-dashboard",
    icon: "ChartNoAxesCombined",
    cover: ["#2b1420", "#a33a5c"],
  },
  {
    title: "ATS Resume Optimizer",
    blurb: "Offline ATS scoring, honest score-raising suggestions and AI-assisted resume tailoring, as a desktop app and a web beta.",
    categories: ["AI", "Engineering"],
    stack: ["Python", "React", "FastAPI", "Docker"],
    repo: "https://github.com/devhonne/ats-resume-optimizer",
    icon: "FileCheck2",
    cover: ["#1a1f1a", "#4f6b3a"],
  },
  {
    title: "Campus Event Management",
    blurb: "MERN-stack foundation for discovering and managing campus events, with a React client and an Express API.",
    categories: ["Engineering"],
    stack: ["MongoDB", "Express", "React", "Node.js"],
    repo: "https://github.com/devhonne/campus-event-management-system",
    icon: "CalendarHeart",
    cover: ["#2a1626", "#7a3b6e"],
  },
];
