import type { Certification, ExperienceItem, ProjectItem, SkillGroup, SmallProject } from "@/types";

export const RESUME_PDF = "/resume/Muhammad_Usama_Waheed_CV.pdf";

export const profile = {
  name: "Muhammad Usama Waheed",
  title: "Frontend AI Engineer | Software Engineering Student",
  location: "Islamabad, Pakistan",
  email: "muhammadusamawaheed665@gmail.com",
  phone: "+92 319 4813616",
  phoneHref: "+923194813616",
  linkedin: "https://www.linkedin.com/in/muhammad-usama-waheed-2b6ab2380/",
  github: "https://github.com/MUsamaWaheed799",
  intro:
    "I build RAG-powered systems and responsive web interfaces, connecting Python/FastAPI backends to large language models and pairing them with accessible, performance-tuned frontends in React and Next.js.",
};

export const summary =
  "Frontend AI Engineer and Software Engineering student who builds RAG-powered systems and responsive web interfaces, integrating Python/FastAPI backends with LLMs (Llama 3.3 70B, Gemma) through retrieval, embeddings, and REST APIs, paired with accessible, performance-tuned frontends in JavaScript, React, and Next.js. I contribute across the stack, from backend design and database work to deployment, using Git/GitHub-based workflows to collaborate in distributed engineering teams.";

export const focusAreas = [
  { icon: "layout", title: "Frontend development", text: "Accessible, performance-tuned interfaces in JavaScript, React, Next.js, and Tailwind CSS." },
  { icon: "sparkles", title: "AI-integrated applications", text: "Chat and advisory products that put LLMs in front of real users." },
  { icon: "search", title: "RAG systems", text: "Retrieval and embeddings that ground answers in verified data." },
  { icon: "server", title: "Python and FastAPI", text: "REST backends that serve model output to the web." },
  { icon: "brain", title: "LLM integration", text: "Llama 3.3 70B and Gemma, with token-streaming interfaces." },
  { icon: "smartphone", title: "Responsive web development", text: "Layouts that work on phones, tablets, and desktops." },
  { icon: "database", title: "Backend and databases", text: "MS SQL Server, MySQL, JDBC, and database design." },
];

export const experience: ExperienceItem[] = [
  {
    role: "Front-End AI Engineering Intern", company: "FlyRank AI", type: "Internship", location: "Remote (Chicago, IL)", period: "Jul 2026 – Present",
    points: [
      "Built the Usama AI Assistant, a RAG chatbot combining FastAPI, Cohere embeddings, and Groq-hosted Llama 3.3 70B, grounding answers in verified resume and project data.",
      "Engineered responsive, accessibility-conscious interfaces in HTML5, CSS3, JavaScript, and Tailwind CSS, using AI-assisted workflows to generate and debug code.",
      "Fixed production issues in cloud deployment, API integration, and CORS configuration while building reusable UI components and a token-streaming chat interface.",
      "Shipped features into a live production site through Git/GitHub-based version control, code review, and branch management alongside a distributed engineering team.",
    ],
    tags: ["RAG", "FastAPI", "Cohere Embeddings", "Llama 3.3 70B", "Groq", "Tailwind CSS", "Git & GitHub"],
  },
  {
    role: "Python Programming Intern", company: "Decodelabs", type: "Internship", location: "Remote", period: "Jul 2026 – Present",
    points: ["Delivered mentor-assigned Python tasks on schedule by debugging scripts against code-review feedback and applying test-driven fixes."],
    tags: ["Python", "Debugging", "Testing", "Code review"],
  },
];

export const skills: SkillGroup[] = [
  { title: "Programming Languages", items: ["JavaScript (ES6+)", "Python", "Java", "SQL"] },
  { title: "Frontend", items: ["HTML5", "CSS3", "React", "Next.js", "Tailwind CSS", "Responsive Web Design"] },
  { title: "Backend and AI", items: ["FastAPI", "Node.js", "REST APIs", "Prompt Engineering", "RAG", "LLM Integration", "Google Gemma", "Llama 3.3 70B", "Cohere Embeddings", "Groq Inference"] },
  { title: "Databases", items: ["MS SQL Server", "MySQL", "JDBC", "Database Design"] },
  { title: "Tools and Deployment", items: ["Git", "GitHub", "Vercel", "Railway"] },
  { title: "Engineering Practices", items: ["Object-Oriented Design", "Event-Driven Programming", "Agile Collaboration", "Debugging", "Testing"] },
];

export const projects: ProjectItem[] = [
  {
    title: "AquaX AI", subtitle: "AI-Powered Smart Irrigation Advisory System",
    tech: ["FastAPI", "Google Gemma", "JavaScript", "HTML5", "CSS3"],
    features: ["AI-powered irrigation recommendations", "English, Urdu, and Roman Urdu support", "Text, voice, and crop-photo input", "Administrative dashboard for usage monitoring"],
    github: "https://github.com/MUsamaWaheed799/AquaX-AI", badge: "Winner, Build with Gemma Hackathon",
  },
  {
    title: "UniHub", subtitle: "University Admissions Aggregator Platform",
    tech: ["Java 17", "Spring Boot", "MySQL", "JavaScript", "HTML5", "CSS3"],
    features: ["Consolidates information for 41 Pakistani universities", "Eligibility criteria, entry-test schedules, and admission deadlines", "Live chat, news feed, and feedback"],
  },
  {
    title: "SQL Studio", subtitle: "University Enrollment Management System",
    tech: ["Java", "JDBC", "MS SQL Server", "HTML5", "CSS3", "JavaScript"],
    features: ["Visual enrollment dashboard", "Runs enrollment queries without writing SQL by hand", "Native Java HTTP server"],
  },
];

export const smallProjects: SmallProject[] = [
  { title: "Mental Health Assessment Platform", tech: "Node.js · HTML5 · CSS3 · JavaScript", description: "Admin dashboard giving staff setup-free access to wellbeing intake responses; deployed on Railway." },
  { title: "Smart Home Automation System", tech: "Java Swing · OOP", description: "Object-oriented desktop dashboard that simulates control and status monitoring of multiple smart-home devices." },
];

export const certifications: Certification[] = [
  { title: "Introduction to Power BI", issuer: "DataCamp", date: "Jul 2026" },
  { title: "Introduction to DAX in Power BI", issuer: "DataCamp", date: "Jul 2026" },
  { title: "AI Fluency: Framework & Foundations", issuer: "Anthropic", date: "Jul 2026" },
  { title: "Claude 101", issuer: "Anthropic Academy", date: "Jul 2026" },
];

export const navItems = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Achievements", href: "/#achievements", id: "achievements" },
  { label: "Education", href: "/#education", id: "education" },
  { label: "Certifications", href: "/#certifications", id: "certifications" },
  { label: "Resume", href: "/resume", id: "resume" },
  { label: "Contact", href: "/#contact", id: "contact" },
];
