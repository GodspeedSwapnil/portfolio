import type { Project } from "./types";

export const projects: readonly Project[] = [
  {
    slug: "nirmaan",
    name: "NIRMAAN - Blockchain Forensic Engine",
    shortSummary:
      "Blockchain investigation prototype for tracing cryptocurrency transfers and identifying destination addresses associated with known VASPs.",
    description:
      "Developed backend functionality involving FastAPI endpoints, Pydantic schemas, multi-chain crawler integrations, provider failover, resilience mechanisms, VASP matching and testing. Built as a five-member team for a national-level hackathon and shortlisted among 600 participating teams. Demonstrations used mock/demo data; the project does not claim successful live-mainnet tracing, production deployment or verified attribution.",
    status: "completed",
    role: "Backend co-developer",
    technologies: [
      "Python",
      "FastAPI",
      "Pydantic",
      "HTTPX",
      "TRON (TRC-20)",
      "Ethereum (ERC-20)",
      "BNB Smart Chain (BEP-20)",
      "Blockchain Explorer APIs",
    ],
    featured: true,
  },
  {
    slug: "student-management-erp",
    name: "Student Management ERP",
    shortSummary: "Backend-driven student management application built with FastAPI and MySQL.",
    description:
      "Implemented RESTful CRUD endpoints, SQLAlchemy database integration, Alembic migrations, partial updates through PATCH and a student-count endpoint using database aggregation. Core CRUD and database integration are implemented; authentication, caching and additional backend functionality are planned rather than completed.",
    status: "in-progress",
    role: "Sole developer",
    technologies: ["Python", "FastAPI", "MySQL", "SQLAlchemy", "Alembic", "Pydantic"],
    featured: true,
  },
  {
    slug: "finpath",
    name: "FinPath - Personal Loan Application Copilot",
    shortSummary: "Full-stack document-driven personal loan application copilot.",
    description:
      "Built a React and FastAPI application with REST APIs, PDF text extraction and document validation. Implemented file-size, page-limit and selectable-text checks, dynamic document checklists and actionable next-step guidance for a simulated personal loan application workflow. The implementation is partial; further development is planned. It does not claim an AI/ML model or real lender integration.",
    status: "in-progress",
    role: "Sole developer",
    technologies: ["Python", "FastAPI", "React", "JavaScript", "REST APIs", "PDF Processing"],
    featured: true,
  },
  {
    slug: "tab-goblin",
    name: "Tab Goblin - Gamified Chrome Extension",
    shortSummary:
      "Gamified Manifest V3 Chrome extension that makes browser-tab management interactive through a pixel-art goblin companion.",
    description:
      "Implemented a goblin companion with dynamically changing moods based on open-tab counts, Chrome Tabs API integration, background service workers, popup-background communication, XP progression, level advancement, reward cooldowns and persistent state using the Chrome Storage API.",
    status: "completed",
    role: "Developer",
    technologies: ["JavaScript", "HTML5", "CSS3", "Chrome Extensions API", "Chrome Storage API"],
    featured: true,
  },
];
