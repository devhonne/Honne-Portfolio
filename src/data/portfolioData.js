// Portfolio data for Devisree Honne
// B.Tech Computer Science Engineering (AI & ML) | SRM University AP

export const personalInfo = {
  name: "Devisree Honne",
  roles: [
    "AI/ML Engineer",
    "Software Developer",
    "Data Engineer",
    "Computer Vision Researcher",
    "Quantum ML Explorer",
  ],
  university: "SRM University AP",
  degree: "B.Tech Computer Science Engineering (AI & ML)",
  graduation: "2027",
  status: "Undergraduate Student • Class of 2027",
  location: "SRM University AP, Amaravati, Andhra Pradesh, India",
  timezone: "IST (UTC +5:30)",
  bio: "Computer Science Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at SRM University AP. Passionate about architecting intelligent systems—from low-power TinyML edge devices and high-throughput data engineering pipelines to hybrid quantum-classical neural networks.",
  aboutDetailed: [
    "I am a Computer Science Engineering student specializing in AI & ML at SRM University AP (Graduation 2027). My technical focus centers on bridging theoretical artificial intelligence with deployable, production-ready engineering solutions.",
    "My hands-on experience spans developing quantized TinyML models for agricultural pest classification on microcontrollers, building real-time Automatic Number Plate Recognition (ANPR) computer vision pipelines, orchestrating automated ETL workflows with Apache Airflow and Docker, and exploring hybrid quantum-classical architectures using Qiskit.",
    "Certified as an Oracle Certified Professional: Java SE 17 Developer, I value sound software design principles, modular codebases, and empirical benchmarking in every system I build.",
  ],
  links: {
    github: "https://github.com/devisree-honne",
    linkedin: "https://www.linkedin.com/in/devisreehonne",
    email: "devisree.honne@example.com", // Placeholder: update with your active email
    emailPlaceholderNote: "Placeholder email — customizable in src/data/portfolioData.js",
    resumePdf: "/Devisree_Honne_Resume.pdf",
  },
  stats: [
    { label: "Core Technical Projects", value: "5" },
    { label: "Research Focus Areas", value: "2+" },
    { label: "Patent Application", value: "1 (Filed)" },
    { label: "Oracle Certification", value: "OCP Java 17" },
  ],
};

export const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Research", href: "#research" },
  { name: "Certifications", href: "#certifications" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

export const skillsCategories = [
  {
    category: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Python", level: "Advanced", badge: "Primary" },
      { name: "Java", level: "Advanced", badge: "OCP Java 17 Certified" },
      { name: "C++", level: "Proficient", badge: "Core Systems" },
      { name: "SQL", level: "Proficient", badge: "Relational DBs" },
      { name: "JavaScript (ES6+)", level: "Proficient", badge: "Web Dev" },
    ],
  },
  {
    category: "AI, ML & Computer Vision",
    icon: "Brain",
    skills: [
      { name: "Machine Learning", level: "Advanced", badge: "Algorithms & Math" },
      { name: "Deep Learning", level: "Advanced", badge: "CNNs, PyTorch, TF" },
      { name: "TensorFlow", level: "Advanced", badge: "TFLite / Model Serving" },
      { name: "OpenCV", level: "Advanced", badge: "Computer Vision & OCR" },
      { name: "TinyML", level: "Proficient", badge: "Edge Quantization" },
      { name: "Scikit-Learn", level: "Advanced", badge: "Classical ML" },
    ],
  },
  {
    category: "Data Engineering & Systems",
    icon: "Database",
    skills: [
      { name: "Apache Airflow", level: "Proficient", badge: "DAG Orchestration" },
      { name: "Docker", level: "Proficient", badge: "Containerization" },
      { name: "PostgreSQL", level: "Proficient", badge: "Data Warehousing" },
      { name: "MongoDB", level: "Proficient", badge: "NoSQL / Document DB" },
      { name: "ETL / Data Pipelines", level: "Proficient", badge: "Batch Processing" },
    ],
  },
  {
    category: "Web & Full-Stack Development",
    icon: "Layout",
    skills: [
      { name: "React.js", level: "Advanced", badge: "Frontend Architecture" },
      { name: "Node.js", level: "Proficient", badge: "Backend Runtime" },
      { name: "Tailwind CSS", level: "Advanced", badge: "Modern UI / UX" },
      { name: "REST APIs", level: "Proficient", badge: "Endpoint Design" },
      { name: "Express.js", level: "Proficient", badge: "MERN Stack" },
    ],
  },
  {
    category: "Developer Tools & Platforms",
    icon: "Cpu",
    skills: [
      { name: "Git", level: "Advanced", badge: "Version Control" },
      { name: "GitHub", level: "Advanced", badge: "CI/CD & Collaboration" },
      { name: "Linux / Bash", level: "Proficient", badge: "CLI Automation" },
      { name: "Jupyter Notebooks", level: "Advanced", badge: "Scientific Computing" },
      { name: "VS Code", level: "Advanced", badge: "Primary IDE" },
    ],
  },
  {
    category: "Emerging Tech & Quantum",
    icon: "Atom",
    skills: [
      { name: "Qiskit", level: "Intermediate", badge: "Quantum Circuits" },
      { name: "Quantum Neural Networks", level: "Intermediate", badge: "VQC / Hybrid QML" },
      { name: "PennyLane", level: "Intermediate", badge: "Quantum Differentiable Programming" },
    ],
  },
];

export const projects = [
  {
    id: "tinyml-pest-detection",
    title: "TinyML-Based Pest Detection",
    category: "AI & Embedded Edge",
    shortDescription: "Ultra-low-power edge AI solution for real-time agricultural pest identification and crop health protection.",
    description: "Architected a resource-efficient TinyML computer vision model designed to execute on microcontroller hardware directly in agricultural environments. Applied 8-bit post-training quantization (INT8) to deep convolutional neural network weights, enabling low-latency, autonomous pest detection without relying on intermittent cloud connectivity.",
    technologies: ["TinyML", "TensorFlow Lite", "Python", "OpenCV", "Edge Computing", "C++"],
    image: "/images/tinyml-pest.svg",
    github: "https://github.com/devisree-honne/tinyml-pest-detection", // GitHub placeholder
    demo: null,
    isPlaceholderLink: true,
    highlights: [
      "Sub-watt power inference profile optimized for battery-powered agricultural field nodes",
      "INT8 post-training quantization reducing model size by over 70% with negligible precision drop",
      "Edge-native execution ensuring zero reliance on cellular/cloud connectivity in rural fields",
      "OpenCV preprocessing pipeline for noise suppression under variable natural lighting",
    ],
  },
  {
    id: "anpr-computer-vision",
    title: "Automatic Number Plate Recognition (ANPR)",
    category: "Computer Vision",
    shortDescription: "Robust real-time deep learning pipeline for vehicle plate localization, geometric rectification, and OCR character extraction.",
    description: "Engineered an end-to-end computer vision system capable of localizing vehicle registration plates and extracting alphanumeric license characters from high-speed video frames. Incorporates custom bounding-box detection, perspective transform rectification, and optical character recognition tuned for diverse lighting, skew angles, and nocturnal conditions.",
    technologies: ["Python", "OpenCV", "Deep Learning", "YOLOv8", "PyTorch", "EasyOCR / Tesseract"],
    image: "/images/anpr-system.svg",
    github: "https://github.com/devisree-honne/anpr-deep-learning", // GitHub placeholder
    demo: null,
    isPlaceholderLink: true,
    highlights: [
      "High-frame-rate plate bounding box localization using lightweight YOLO detection heads",
      "Adaptive perspective warping and bilateral filtering for angled and motion-blurred plates",
      "Character segmentation and alphanumeric verification engine with high OCR confidence",
      "Modular pipeline architecture ready for edge camera stream integration",
    ],
  },
  {
    id: "ecommerce-data-pipeline",
    title: "E-Commerce Data Engineering Pipeline",
    category: "Data Engineering",
    shortDescription: "Automated, containerized ETL/ELT pipeline orchestrating high-volume transactional data ingestion with Airflow and Docker.",
    description: "Designed a fault-tolerant, scalable data engineering pipeline to ingest, clean, validate, and load high-throughput e-commerce transaction data into an analytical PostgreSQL data warehouse. Scheduled through modular Apache Airflow DAGs, fully containerized with Docker to ensure cross-environment consistency, data quality assertions, and automated failure retries.",
    technologies: ["Apache Airflow", "Docker", "PostgreSQL", "Python", "SQL", "Pandas"],
    image: "/images/data-pipeline.svg",
    github: "https://github.com/devisree-honne/ecommerce-data-pipeline", // GitHub placeholder
    demo: null,
    isPlaceholderLink: true,
    highlights: [
      "Automated DAG orchestration with granular task dependencies and retry strategies",
      "Containerized deployment using Docker Compose for isolated microservices",
      "Automated schema validation, deduplication, and transactional anomaly detection",
      "Optimized PostgreSQL relational analytical star-schema design for business intelligence queries",
    ],
  },
  {
    id: "campus-event-management",
    title: "Campus Event Management System",
    category: "Full-Stack Web",
    shortDescription: "Responsive full-stack collegiate event management platform built on the MERN stack with automated RSVPs.",
    description: "Developed a comprehensive collegiate web application to streamline university event scheduling, ticketing, student RSVPs, and departmental administrative oversight. Engineered with React.js and Tailwind CSS on the frontend, supported by a scalable Node.js/Express REST API and MongoDB document store with role-based access control.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT Auth"],
    image: "/images/campus-events.svg",
    github: "https://github.com/devisree-honne/campus-event-management", // GitHub placeholder
    demo: null,
    isPlaceholderLink: true,
    highlights: [
      "Role-Based Access Control (RBAC) supporting Administrators, Club Organizers, and Students",
      "Dynamic event browsing with search, category filtering, and real-time seat availability",
      "Secure token authentication and validation for seamless registration flows",
      "Fully responsive mobile-first UI with responsive dashboards and notification state",
    ],
  },
  {
    id: "hybrid-quantum-classical-nn",
    title: "Hybrid Quantum-Classical Neural Networks",
    category: "Quantum Machine Learning",
    shortDescription: "Research framework pairing Variational Quantum Circuits (VQCs) with classical neural layers for high-dimensional feature learning.",
    description: "Investigated the expressive power and trainability of hybrid quantum-classical neural architectures on NISQ-era quantum simulators. Built parameterized quantum circuits (PQCs) using Qiskit and PennyLane, combining quantum angle encoding with classical convolutional feature extractors to study barren plateaus and trainability dynamics.",
    technologies: ["Python", "Qiskit", "PennyLane", "PyTorch", "Quantum Machine Learning", "NumPy"],
    image: "/images/quantum-nn.svg",
    github: "https://github.com/devisree-honne/hybrid-quantum-classical-nn", // GitHub placeholder
    demo: null,
    isPlaceholderLink: true,
    highlights: [
      "Implementation of Parameterized Quantum Circuits (PQCs) with entangling CNOT layers",
      "Evaluation of quantum state expectation values for end-to-end gradient backpropagation",
      "Comparative benchmarking against standard classical Multi-Layer Perceptrons (MLPs)",
      "Empirical exploration of barren plateaus and parameter initialization strategies",
    ],
  },
];

export const experiences = [
  {
    role: "Summer Internship – Pest Detection",
    company: "Edge AI / Agricultural Systems",
    companyType: "Internship",
    location: "India",
    period: "May 2025 – July 2025",
    type: "Industry Internship",
    isUpcoming: false,
    dateNote: null,
    summary: "Spearheaded the development and deployment of lightweight deep learning models tailored for automated crop pest detection on embedded microcontrollers.",
    responsibilities: [
      "Trained and evaluated compact convolutional neural network architectures for multiclass agricultural pest classification.",
      "Implemented INT8 post-training quantization and pruning routines using TensorFlow Lite for Microcontrollers.",
      "Benchmarked on-device execution metrics including inference latency, RAM footprint, and sub-watt thermal performance.",
      "Collaborated with cross-functional teams to test model robustness under natural outdoor lighting and leaf moisture conditions.",
    ],
    skills: ["TinyML", "TensorFlow Lite", "Python", "OpenCV", "Edge Computing", "Embedded C++"],
  },
  {
    role: "Research Internship – ANPR",
    company: "Intelligent Transportation & Computer Vision",
    companyType: "Research",
    location: "SRM University AP / Partner Lab",
    period: "August 2025 onwards",
    type: "Research Internship",
    isUpcoming: true,
    dateNote: "Please verify exact starting dates with institutional supervisor prior to official publication.",
    summary: "Conducting specialized research in automated license plate detection and character recognition pipelines under unconstrained real-world traffic scenarios.",
    responsibilities: [
      "Formulating deep learning strategies for high-precision bounding box detection across variable vehicle speeds and angles.",
      "Developing adaptive image rectification pipelines to normalize skewed, low-resolution, and reflective license plates.",
      "Benchmarking character segmentation algorithms and modern OCR backbones on varied state and national vehicle plate formats.",
      "Documenting empirical accuracy, inference throughput, and failure modes across edge hardware testbeds.",
    ],
    skills: ["Computer Vision", "YOLOv8", "PyTorch", "OpenCV", "OCR Algorithms", "Image Processing"],
  },
];

export const researchAndPublications = [
  {
    title: "SafeHold SOS: AI-Ready Privacy-Aware Safety Alert System for Women",
    type: "Patent Application / Research System",
    referenceId: "IN-202641108206",
    status: "Patent Application Filed (IPO)",
    domain: "Artificial Intelligence & Intelligent Safety Systems",
    description: "Designed a privacy-preserving emergency safety system engineered to recognize rapid distress indicators through multimodal sensor fusion. Incorporates edge-aware event triggers and encrypted telemetry dispatch, ensuring user confidentiality while guaranteeing low-latency distress broadcasting to verified responders.",
    highlights: [
      "On-device privacy-aware trigger detection preserving location telemetry until an alert state is confirmed",
      "Multimodal sensor integration designed for instant responsiveness in low-network coverage scenarios",
      "Official Patent Application Reference: IN-202641108206 filed with the Indian Patent Office",
    ],
    patentNote: "Official Application Reference: IN-202641108206",
  },
  {
    title: "Hybrid Quantum-Classical Neural Network Research",
    type: "Research Framework",
    referenceId: "Research Investigation",
    status: "Active Research",
    domain: "Quantum Machine Learning (QML)",
    description: "Empirical study evaluating the integration of variational quantum circuits (PQCs) with classical convolutional networks. Explores how quantum feature maps and entanglement layers affect expressibility and inductive biases in pattern recognition benchmarks compared to classical deep learning models.",
    highlights: [
      "Exploration of barren plateau phenomena and gradient vanishing in variational quantum circuits",
      "Investigation of quantum kernel methods and angle embedding techniques for complex classification tasks",
      "Formulated experimental pipelines with Qiskit and PennyLane backends",
    ],
    patentNote: null,
  },
];

export const certifications = [
  {
    title: "Oracle Certified Professional: Java SE 17 Developer",
    issuer: "Oracle",
    code: "1Z0-829 (OCP)",
    status: "Certified",
    date: "Verified Credential",
    badge: "Official Certification",
    credentialId: "Placeholder: Enter your Oracle Certificate Verification ID",
    credentialLink: "https://catalog-education.oracle.com",
    isPlaceholderVerification: true,
    description: "Demonstrates comprehensive proficiency in Java SE 17 enterprise development, covering core language semantics, functional programming, memory management, and modern concurrent application design.",
    topics: [
      "Object-Oriented Design & Clean Architecture",
      "Java Memory Model, Garbage Collection & Performance",
      "Concurrency, Multi-Threading & Executor Services",
      "Modern Java Streams API & Functional Lambdas",
      "Java Platform Module System (JPMS) & Sealed Classes",
      "JDBC Database Operations & File I/O (NIO.2)",
    ],
  },
];

export const achievements = [
  {
    title: "Amaravati Quantum Valley Hackathon",
    category: "Quantum Computing & Hackathons",
    organization: "Amaravati Quantum Initiative",
    year: "2026",
    description: "Recognized for prototyping an innovative quantum-assisted computational pipeline. Applied Qiskit circuit optimization and variational methods under competitive hackathon constraints to address complex algorithmic challenges.",
    skillsGained: ["Quantum Algorithm Prototyping", "Qiskit Optimization", "Rapid Prototyping"],
  },
  {
    title: "Qiskit Fall Fest SRM University AP 2026",
    category: "Quantum Community & Technical Competition",
    organization: "IBM Quantum / SRM University AP",
    year: "2026",
    description: "Participated and contributed in the prestigious Qiskit Fall Fest hosted at SRM University AP. Solved hands-on quantum circuit challenges, explored quantum teleportation and VQE applications, and engaged in technical knowledge exchange with fellow researchers.",
    skillsGained: ["Quantum State Manipulation", "Variational Quantum Eigensolver (VQE)", "Circuit Depth Minimization"],
  },
];

export const education = {
  institution: "SRM University AP",
  location: "Amaravati, Andhra Pradesh, India",
  degree: "Bachelor of Technology (B.Tech)",
  major: "Computer Science and Engineering",
  specialization: "Artificial Intelligence and Machine Learning (AI & ML)",
  duration: "2023 – 2027",
  expectedGraduation: "June 2027",
  highlights: [
    "Specialized coursework in Machine Learning, Deep Learning, Data Structures & Algorithms, Database Systems, Computer Networks, and Operating Systems.",
    "Active participation in campus research initiatives across Computer Vision and Quantum Computing.",
    "Certified Java SE 17 Developer (Oracle Certified Professional).",
  ],
};
