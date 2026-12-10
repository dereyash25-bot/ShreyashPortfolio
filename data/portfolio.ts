export interface NavItem {
  label: string;
  href: string;
}

export interface Pillar {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
  certificate?: {
    title: string;
    issuer: string;
    duration: string;
    url?: string;
  };
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export interface ProjectProblem {
  title: string;
  solution: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: "Full-Stack" | "AI & Desktop" | "Automation";
  year: string;
  tagline: string;
  description: string;
  impact: string;
  roleSummary: string;
  problemsSolved: ProjectProblem[];
  architectureHighlights: string[];
  metrics: ProjectMetric[];
  homeStack?: string[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  accentLabel: string;
}

export interface SkillGroup {
  number: string;
  category: string;
  subtitle: string;
  skills: {
    name: string;
    level: number;
    note: string;
  }[];
}

export const SITE_CONFIG = {
  brand: "Shreyash®",
  ownerName: "Shreyash S. Dere",
  headlineTop: "Hey, I'm Shreyash Dere —",
  headlineMain: "Full Stack\nDeveloper",
  heroRightTitle: "Great code should\nfeel invisible.",
  heroRightCopy:
    "CSE student & Intern at Teliolabs building React apps, REST APIs, AI tools, and telecom automation.",
  aboutEyebrow: "Behind the Craft",
  aboutHeadline: "Shaping Reliable Systems & Clean Interfaces",
  aboutBody:
    "B.Tech Computer Science Engineering student with 6 months of internship experience at Teliolabs. I build fast, responsive React web applications, Python and Java backends, and practical automation tools that solve real-world business problems.",
  aboutSubCta: "Let's Build Something Meaningful Together",
  email: "dereyash25@gmail.com",
  phone: "+91-76204-20823",
  location: "Amaravati, Maharashtra, India",
  fullAddress: "Forest Colony, Amaravati, Maharashtra, India",
  availability: "Intern @ Teliolabs · Open to Opportunities",
  resumeUrl: "/resume/Shreyash_S_Dere_Resume.pdf",
  naukriUrl: "https://www.naukri.com",
  socials: [
    { label: "Naukri", href: "https://www.naukri.com" },
    { label: "GitHub", href: "https://github.com" },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Contact Me", href: "/contact" },
];

export const HERO_PILLARS: Pillar[] = [
  {
    number: "#01",
    title: "Full-Stack Web Apps",
    description: "Clean React.js dashboards, portals & user workflows.",
  },
  {
    number: "#02",
    title: "Backend & REST APIs",
    description: "Python, FastAPI, Java & third-party app integrations.",
  },
  {
    number: "#03",
    title: "Telecom & Automation",
    description: "Automated job monitoring, alerts & client reporting.",
  },
  {
    number: "#04",
    title: "AI & Document Tools",
    description: "Smart OCR text extraction, fraud checks & SQL databases.",
  },
];

export const TECH_STRIP = [
  { name: "Python", symbol: "PY" },
  { name: "Data Structure & Algorithm", symbol: "DS" },
  { name: "React.js", symbol: "⚛" },
  { name: "SQL", symbol: "DB" },
  { name: "FastAPI", symbol: "⚡" },
  { name: "OSS / BSS", symbol: "◈" },
];

export const HOME_HIGHLIGHT_CARDS = [
  {
    number: "01",
    eyebrow: "Career Journey",
    title: "Experience",
    subtitle:
      "Intern at Teliolabs building internal HR platforms and automated telecom monitoring tools for TTBS.",
    href: "/experience",
    cta: "Explore Experience",
  },
  {
    number: "02",
    eyebrow: "Selected Work",
    title: "Projects",
    subtitle:
      "SmartTrack HR Verification Network, TTBS Monitoring Automation, and ChequeShield AI Cheque Verification.",
    href: "/projects",
    cta: "View Projects",
  },
  {
    number: "03",
    eyebrow: "Technical Stack",
    title: "Skills",
    subtitle:
      "Python, Java, SQL, React.js, FastAPI, DSA, OOPS, Linux, Git & API testing.",
    href: "/skills",
    cta: "Inspect Skills",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Intern",
    company: "Teliolabs",
    location: "Enterprise Telecom & Web Apps",
    period: "June 2026 – Dec 2026",
    type: "6 Months Internship",
    summary:
      "Worked across both internal web products and client-facing telecom automation—building HR platform features for SmartTrack and helping design and automate daily monitoring and reporting for Tata Tele Business Services (TTBS).",
    highlights: [
      "Co-authored the requirements specification and automation workflow for TTBS network job monitoring across ECI, Nokia, MPLS, and Tejas systems.",
      "Helped replace manual terminal and database checks with automated 13-step job validation, stuck-process detection, and scheduled client email reports.",
      "Built responsive React.js pages and backend API integrations for SmartTrack, connecting Zoho People and Keka HR to keep employee records in sync.",
      "Supported day-to-day telecom operations through shift monitoring, log analysis, and troubleshooting.",
    ],
    stack: [
      "React.js",
      "Python",
      "FastAPI",
      "Java",
      "REST APIs",
      "Redis",
      "OSS / BSS",
      "SQL",
    ],
    certificate: {
      title: "Internship Completion Certificate",
      issuer: "Teliolabs",
      duration: "6 Months Internship · June 2026 – Dec 2026",
      url: "/certificates/Teliolabs_Internship_Certificate.pdf",
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Technology — Computer Science Engineering",
    institution: "Prof. Ram Meghe Institute of Technology & Research, Amravati",
    period: "2023 – 2027 · Percentage: 62%",
    detail:
      "Core coursework in Data Structures & Algorithms, OOPS, Database Management Systems (DBMS), Networking Basics, Linux, and Cryptography. Final Year Project: ChequeShield.",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Maharashtra State Board",
    period: "2023 · Percentage: 68.17%",
    detail: "Higher secondary science and mathematics track.",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Maharashtra State Board",
    period: "2021 · Percentage: 80.80%",
    detail: "Strong academic foundation across STEM and analytical subjects.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    number: "#01",
    title: "SmartTrack — Employee Background Check Network",
    category: "Full-Stack",
    year: "2026",
    tagline:
      "A B2B web platform that lets HR teams verify a candidate's past work history and rehire eligibility in seconds.",
    description:
      "Connects companies and HR teams onto one shared verification network with dedicated HR and Admin portals. HR teams can upload employee exit records, sync existing tools like Zoho People or Keka HR, search candidates by PAN number, and download verified PDF background reports.",
    impact:
      "Replaces weeks of manual phone and email follow-ups with instant candidate lookups, clear rehire ratings, and ready-to-download PDF reports.",
    roleSummary:
      "Built responsive React.js portal pages and connected backend APIs with Zoho People and Keka HR systems.",
    problemsSolved: [
      {
        title: "Slow Manual Background Checks",
        solution:
          "Instead of HR teams waiting days or weeks for replies from past employers, verified companies upload work and exit records once—allowing instant PAN-based candidate searches and downloadable PDF reports.",
      },
      {
        title: "Unclear Hiring & Conduct Feedback",
        solution:
          "Standardized candidate reviews into clear Rehire Eligibility statuses (Yes, Conditional, or No) using structured performance ratings and clear conduct flags (like absconding or fake documents).",
      },
      {
        title: "Tedious Manual Data Entry",
        solution:
          "Made onboarding effortless with 4 upload options: single record form with document reading, CSV/Excel bulk upload, one-click Zoho & Keka HR sync, and a developer REST API.",
      },
      {
        title: "Employee Data Privacy & Access Control",
        solution:
          "Protected sensitive details like PAN numbers with encrypted hashing, tracked employee consent, and added company-level permissions and activity logs.",
      },
    ],
    architectureHighlights: [
      "Two Portals: HR Portal (search, upload, directory, quotas) & Admin Portal (company approvals, billing, support)",
      "4 Ways to Add Data: Single form, CSV/Excel bulk upload, Zoho/Keka HR sync, and REST API",
      "Standardized Rehire Scoring & Instant PDF Background Report Download",
      "Encrypted PAN Lookups, Employee Consent Tracking & Role-Based Permissions",
    ],
    metrics: [
      { label: "Upload Options", value: "4 Methods" },
      { label: "HR Sync", value: "Zoho & Keka" },
      { label: "Lookup Speed", value: "Instant" },
      { label: "Data Safety", value: "Encrypted" },
    ],
    homeStack: ["React.js", "Python", "REST APIs", "Docker", "Redis"],
    stack: [
      "React.js",
      "Python",
      "REST APIs",
      "PostgreSQL",
      "Docker",
      "Redis & Celery",
      "Zoho & Keka API",
      "SQL",
    ],
    liveUrl: "/experience",
    repoUrl: "https://github.com",
    accentLabel: "B2B SaaS",
  },
  {
    id: "proj-2",
    number: "#02",
    title: "Telecom Networking Automation",
    category: "Automation",
    year: "2026",
    tagline:
      "Automated network job monitoring and daily client report delivery for Tata Tele Business Services (TTBS).",
    description:
      "Built at Teliolabs to eliminate manual server checking and Excel report building. The system automatically checks daily network discovery jobs across multiple telecom vendors (ECI, Nokia, MPLS, Tejas), spots failed or stuck steps early, and sends formatted status reports to the client.",
    impact:
      "Saves daily manual effort for operations teams, catches silent job failures early, and ensures accurate client reports are delivered on time.",
    roleSummary:
      "Co-authored the business requirements document and built React UI components, API integrations, and automated monitoring workflows.",
    problemsSolved: [
      {
        title: "Manual 13-Step Job Checking",
        solution:
          "Instead of analysts manually querying databases to check if each step finished in order, the system automatically checks all 13 stages, flags stuck jobs, and helps restart from the exact failed step.",
      },
      {
        title: "Missed Incomplete Network Files",
        solution:
          "Automatically checks Nokia network dump files for missing end markers caused by disk-space issues—catching incomplete files that previously required manual terminal inspection.",
      },
      {
        title: "Slow Manual Excel Reporting",
        solution:
          "Turns raw server logs into clean Completed / Failed / Warning statuses, builds the TTBS-format report automatically, and sends it by email.",
      },
    ],
    architectureHighlights: [
      "Automated checks across ECI, Nokia, MPLS, and Tejas network systems",
      "13-step job sequence validation and stuck-process detection",
      "Automatic file completeness checks to catch truncated logs",
      "One-click TTBS Excel/CSV report generation and automated email delivery",
    ],
    metrics: [
      { label: "Job Checks", value: "13 Stages" },
      { label: "Vendors", value: "ECI / Nokia / Tejas" },
      { label: "Reporting", value: "Automated" },
      { label: "Role", value: "Co-Author & Dev" },
    ],
    homeStack: ["React.js", "Java", "Spring Boot", "SQL"],
    stack: [
      "React.js",
      "Java",
      "Spring Boot",
      "REST APIs",
      "OSS / BSS",
      "SQL",
      "Linux CLI",
    ],
    liveUrl: "/experience",
    repoUrl: "https://github.com",
    accentLabel: "Enterprise",
  },
  {
    id: "proj-3",
    number: "#03",
    title: "ChequeShield — AI Cheque Verification",
    category: "AI & Desktop",
    year: "2026–2027",
    tagline:
      "Desktop banking app that reads paper cheques, checks signatures, and flags fraud in under 2 seconds.",
    description:
      "My final-year B.Tech project built with an Electron + React desktop interface, a Python FastAPI backend, and a MySQL/SQLite database. It helps bank staff scan paper cheques, read key details automatically, spot tampered cheques or forged signatures, and safely approve valid cheques fast.",
    impact:
      "Caught 100% of test fraud cases while auto-approving over 91% of genuine cheques in about 1.85 seconds—with clear visual explanations for bank reviewers.",
    roleSummary:
      "Co-built the cheque scanning & OCR pipeline, FastAPI backend, Electron/React desktop app, AI signature check, and tamper-proof audit log.",
    problemsSolved: [
      {
        title: "Slow Manual Cheque Checking",
        solution:
          "Automatically checks scan clarity, reads IFSC codes, account numbers, and written amounts using OCR, and verifies bank rules in under 2 seconds.",
      },
      {
        title: "Detecting Fake Signatures Without Sharing Customer Data",
        solution:
          "Uses privacy-safe AI signature matching so banks can verify customer signatures accurately without ever sharing private signature images between banks.",
      },
      {
        title: "Clear Decisions & Tamper-Proof Records",
        solution:
          "Shows tellers exactly why a cheque was flagged (ink tampering, signature mismatch, duplicate scan) and saves every decision in a tamper-proof digital log.",
      },
    ],
    architectureHighlights: [
      "Desktop App: Electron + React UI connected to a fast Python FastAPI backend and MySQL/SQLite database",
      "Smart OCR Reader: Accurately reads IFSC codes, account numbers, and Indian Rupees in words & figures",
      "Tampering & Signature Check: Spots edited scans, ink differences, duplicate cheques, and forged signatures",
      "Clear Explanations & Tamper-Proof Audit Log for every banking decision",
    ],
    metrics: [
      { label: "Fraud Caught", value: "100%" },
      { label: "Auto-Cleared", value: "91.6%" },
      { label: "Process Time", value: "~1.85s" },
      { label: "IFSC Accuracy", value: "100%" },
    ],
    homeStack: ["React.js", "Tailwind CSS", "Electron", "XGBoost", "SQL"],
    stack: [
      "React.js",
      "Tailwind CSS",
      "Electron",
      "Python",
      "FastAPI",
      "MySQL",
      "SQLAlchemy",
      "PaddleOCR",
      "XGBoost",
      "JWT",
    ],
    liveUrl: "/contact",
    repoUrl: "https://github.com",
    accentLabel: "AI / FinTech",
  },
];

export const SKILLS_LIST: string[] = [
  "Python",
  "Java",
  "SQL",
  "React.js",
  "Data Structures & Algorithms",
  "FastAPI",
  "REST APIs",
  "Tailwind CSS",
  "Electron",
  "PaddleOCR",
  "XGBoost",
  "OOPS",
  "DBMS",
  "OSS / BSS",
  "Telecom Automation",
  "Networking Basics",
  "Linux Commands",
  "GitHub",
  "GitLab",
  "Postman",
  "Cryptography",
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: "#01",
    category: "Languages & Core CS",
    subtitle: "Strong algorithmic and object-oriented engineering foundations.",
    skills: [
      { name: "Python", level: 92, note: "FastAPI, Celery, OCR pipelines & ML" },
      { name: "Java", level: 88, note: "OOPS, backend logic & problem solving" },
      { name: "SQL & DBMS", level: 88, note: "MySQL, SQLite, relational modeling & polling" },
      { name: "Data Structures & Algorithms", level: 86, note: "Graphs, optimization & problem solving" },
    ],
  },
  {
    number: "#02",
    category: "Web & Application Development",
    subtitle: "Responsive user interfaces and multi-tenant API integrations.",
    skills: [
      { name: "React.js", level: 92, note: "Multi-tenant SaaS portals & enterprise UI" },
      { name: "REST APIs & FastAPI", level: 90, note: "Zoho/Keka OAuth, X-API-Key & micro-routers" },
      { name: "Electron & Desktop UI", level: 82, note: "Secure IPC teller workspace & Tailwind CSS" },
      { name: "OOPS & System Design", level: 86, note: "Modular multi-tier architecture" },
    ],
  },
  {
    number: "#03",
    category: "Telecom, AI & Security",
    subtitle: "Production OSS automation, forensic ML, and privacy-preserving security.",
    skills: [
      { name: "OSS / BSS & Telecom Automation", level: 88, note: "TTBS ECI/Nokia/Tejas discovery & OAP" },
      { name: "Unified Assurance (UA) & Networking", level: 84, note: "Service assurance, TL1 dumps & topology" },
      { name: "Linux Commands", level: 86, note: "Log inspection, PID recovery & monitoring" },
      { name: "Cryptography & Privacy", level: 84, note: "AES blind hashing, SHA-256 chains & JWT" },
    ],
  },
  {
    number: "#04",
    category: "Developer Tools & Soft Skills",
    subtitle: "Collaborative engineering workflow and client-facing delivery.",
    skills: [
      { name: "GitHub & GitLab", level: 90, note: "Version control & team collaboration" },
      { name: "Postman & API Testing", level: 88, note: "API contracts, OAuth & debugging" },
      { name: "Problem Solving & Decision-Making", level: 92, note: "Shift triage, BRS authoring & ownership" },
      { name: "Communication & Management", level: 90, note: "Cross-team & TTBS client project delivery" },
    ],
  },
];

export const CONTACT_FAQS = [
  {
    q: "What roles am I currently looking for?",
    a: "Software Developer, Full-Stack Developer (React / Python / FastAPI / Java), and Backend, AI, or Telecom Automation Engineering roles.",
  },
  {
    q: "Where am I based and can I relocate?",
    a: "I'm based in Amaravati, Maharashtra, India, and open to remote, hybrid, or on-site roles across India.",
  },
  {
    q: "How can you reach me fastest?",
    a: "Email dereyash25@gmail.com, call +91-76204-20823, or connect via my Naukri profile link on the home page.",
  },
];
