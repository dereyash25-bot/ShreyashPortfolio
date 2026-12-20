export interface NavItem {
  label: string;
  href: string;
}

export interface Pillar {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceCertificate {
  title: string;
  issuer: string;
  duration: string;
  url?: string;
}

export interface ExperienceTrack {
  id: string;
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  skills?: string[];
  certificate?: ExperienceCertificate;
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
  tracks?: ExperienceTrack[];
  stack: string[];
  certificate?: ExperienceCertificate;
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

export interface ProjectContribution {
  number: string;
  title: string;
  description: string;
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
  contributions?: ProjectContribution[];
  problemsSolved: ProjectProblem[];
  architectureHighlights: string[];
  metrics: ProjectMetric[];
  homeStack?: string[];
  stack: string[];
  liveUrl: string;
  repoUrl?: string;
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
    "CSE student & Intern at Teliolabs Communication building React apps, REST APIs, AI tools, and telecom automation.",
  aboutEyebrow: "Behind the Craft",
  aboutHeadline: "Shaping Reliable Systems & Clean Interfaces",
  aboutBody:
    "B.Tech Computer Science Engineering student with 6 months of internship experience at Teliolabs Communication. I build fast, responsive React web applications, Python backends, and practical automation tools that solve real-world business problems.",
  aboutSubCta: "Let's Build Something Meaningful Together",
  email: "dereyash25@gmail.com",
  phone: "+91-76204-20823",
  location: "Amaravati, Maharashtra, India",
  fullAddress: "Maharashtra, India",
  availability: "Intern @ Teliolabs Communication · Open to Opportunities",
  resumeUrl: "/resume/Shreyash_S_Dere_Resume.pdf",
  naukriUrl: "https://www.naukri.com",
  githubUrl: "https://github.com",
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
    title: "Full-Stack Apps",
    description: "Clean React.js dashboards, portals & user workflows.",
  },
  {
    number: "#02",
    title: "Backend & REST APIs",
    description: "Python, FastAPI & third-party app integrations.",
  },
  {
    number: "#03",
    title: "Automation",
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
  { name: "React.js", symbol: "⚛" },
  { name: "SQL", symbol: "DB" },
  { name: "FastAPI", symbol: "⚡" },
  { name: "REST APIs", symbol: "⇄" },
  { name: "Cloud Fundamentals", symbol: "CC" },
];

export const HOME_HIGHLIGHT_CARDS = [
  {
    number: "01",
    eyebrow: "Career Journey",
    title: "Experience",
    subtitle:
      "Intern at Teliolabs Communication building internal HR platforms and automated telecom monitoring tools for TTBS.",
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
      "Python, SQL, React.js, FastAPI, Linux, Git & API testing.",
    href: "/skills",
    cta: "Inspect Skills",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Intern",
    company: "Teliolabs Communication",
    location: "Enterprise Telecom & Web Apps",
    period: "June 2026 – Dec 2026",
    type: "6 Months Internship",
    summary:
      "Worked across both internal web products and client-facing telecom automation—building HR platform features for SmartTrack and helping design and automate daily monitoring and reporting for Tata Tele Business Services (TTBS).",
    highlights: [],
    tracks: [
      {
        id: "track-smarttrack",
        title: "SmartTrack — Employee Background Check Network",
        period: "29 June – 29 Sep 2026",
        summary:
          "Built internal B2B web platform features enabling HR teams to verify candidate work history and rehire eligibility.",
        highlights: [
          "Built responsive React.js portal pages for HR and Admin workflows, candidate PAN lookups, and verified PDF background reports.",
          "Connected backend REST APIs with Zoho People and Keka HR to keep employee work and exit records in sync.",
        ],
        skills: [
          "React.js",
          "Python",
          "REST APIs",
          "PostgreSQL",
          "Docker",
          "Redis",
          "Keka HR API",
          "SQL",
        ],
        certificate: {
          title: "SmartTrack Internship Certificate",
          issuer: "Teliolabs Communication",
          duration: "29 June – 29 Sep 2026",
          url: "/certificates/Teliolabs_Internship_Certificate.pdf",
        },
      },
      {
        id: "track-telecom",
        title: "Telecom Networking Automation (TTBS)",
        period: "3 Sep – 3 Dec 2026",
        summary:
          "Designed and automated daily network job monitoring, validation, and scheduled client reporting for Tata Tele Business Services (TTBS).",
        highlights: [
          "Worked on automation that generates automatic email alerts whenever a Circuit ID fails across any vendor (ECI, Nokia, MPLS, Tejas).",
          "Built the React.js frontend dashboard and integrated backend REST APIs for live network monitoring.",
          "Supported database operations by creating services for users in Unified Assurance (UA), alongside daily telecom operations, log analysis, and documentation.",
        ],
        skills: [
          "React.js",
          "Spring Boot",
          "REST APIs",
          "OSS / BSS",
          "Unified Assurance (UA)",
          "SQL",
          "Linux",
        ],
        certificate: {
          title: "Telecom Automation Internship Certificate",
          issuer: "Teliolabs Communication",
          duration: "3 Sep – 3 Dec 2026",
          url: "/certificates/Teliolabs_Internship_Certificate.pdf",
        },
      },
    ],
    stack: [
      "React.js",
      "Python",
      "FastAPI",
      "REST APIs",
      "Redis",
      "OSS / BSS",
      "SQL",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Technology — Computer Science Engineering",
    institution: "Prof. Ram Meghe Institute of Technology & Research, Amravati",
    period: "2023 – 2027 · Percentage: 62%",
    detail:
      "Core coursework in Data Structures & Algorithms, OOPS, Database Management Systems (DBMS), Networking Basics, and Cryptography. Final Year Project: ChequeShield.",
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
      "A multi-tenant B2B SaaS platform that simplifies employee background checks, rehire eligibility, and HRMS sync.",
    description:
      "SmartTrack is a multi-tenant B2B SaaS platform built to make employee background verification (BGV) effortless. It helps organizations manage work records, verify candidate job history, check rehire eligibility, and connect external HRMS tools like Keka HR.",
    impact:
      "Streamlines subscription tracking, plan-based HR access across Free, Silver, and Gold tiers, Keka HR connectivity, and core backend API workflows.",
    roleSummary:
      "Built subscription, license & quota, billing, add-on, and tier-based HR access modules—plus Keka HR integration, Python backend APIs, and technical documentation.",
    contributions: [
      {
        number: "01",
        title: "License & Quota Management",
        description:
          "Built and improved subscription-based license and quota tools so HR teams can easily track usage limits and available seats.",
      },
      {
        number: "02",
        title: "Billing & Subscription Management",
        description:
          "Designed clean billing and subscription views, giving companies clear visibility into active plans and subscription details.",
      },
      {
        number: "03",
        title: "Add-on Management",
        description:
          "Added add-on management features so organizations can flexibly unlock extra platform capabilities as their needs grow.",
      },
      {
        number: "04",
        title: "HR Access Management",
        description:
          "Implemented plan-based HR access controls across Free, Silver, and Gold subscription tiers.",
      },
      {
        number: "05",
        title: "Keka HR Integration",
        description:
          "Connected Keka HR with SmartTrack to keep external HRMS data synced smoothly with the verification platform.",
      },
      {
        number: "06",
        title: "Chatbot",
        description:
          "Built and integrated an interactive chatbot feature to help HR teams navigate SmartTrack workflows and resolve queries faster.",
      },
      {
        number: "07",
        title: "Technical Documentation",
        description:
          "Created and maintained clear technical documentation to support smooth onboarding and ongoing development.",
      },
    ],
    problemsSolved: [
      {
        title: "Difficult Subscription Tracking",
        solution:
          "Improved license and quota visibility so HR teams can monitor active limits and remaining resources in real time.",
      },
      {
        title: "Billing Information Management",
        solution:
          "Organized company plan and subscription details into clean, easy-to-scan billing interfaces.",
      },
      {
        title: "Limited Additional Capabilities",
        solution:
          "Built add-on management functionality so organizations can tailor and expand features beyond their base plan.",
      },
      {
        title: "Plan-Based HR Access",
        solution:
          "Supported structured, subscription-tier access controls across Free, Silver, and Gold plans.",
      },
      {
        title: "Separate HRMS Platforms",
        solution:
          "Integrated Keka HR connectivity to bridge external HR systems directly with SmartTrack.",
      },
      {
        title: "Disconnected Platform Modules",
        solution:
          "Supported Python backend and REST API development so core modules and integrations work reliably together.",
      },
    ],
    architectureHighlights: [
      "Subscription-based License, Quota, Billing & Add-on Management",
      "Plan-based HR Access Control across Free, Silver & Gold tiers",
      "Keka HR Integration & Python REST API Backend",
      "Clear Technical Documentation for Core Modules & Integrations",
    ],
    metrics: [
      { label: "Subscription Tiers", value: "3 Plans" },
      { label: "HRMS Sync", value: "Keka HR" },
      { label: "Modules Built", value: "7 Areas" },
      { label: "Backend", value: "Python API" },
    ],
    homeStack: ["React.js", "Python", "REST APIs", "Docker", "Redis"],
    stack: [
      "React.js",
      "Python",
      "REST APIs",
      "PostgreSQL",
      "Docker",
      "Redis & Celery",
      "Keka HR API",
      "SQL",
    ],
    liveUrl: "/experience",
    accentLabel: "B2B SaaS",
  },
  {
    id: "proj-2",
    number: "#02",
    title: "Telecom Network Monitoring & Automation",
    category: "Automation",
    year: "2026",
    tagline:
      "Streamlining network job monitoring, automated Circuit ID failure alerts, and scheduled client reporting across ECI, Nokia, MPLS, and Tejas platforms.",
    description:
      "A telecom automation project focused on streamlining network job monitoring and operational workflows across ECI, Nokia, MPLS, and Tejas platforms. Automates Circuit ID failure email alerts, integrates backend monitoring APIs into a React.js dashboard, and supports Unified Assurance (UA) user services.",
    impact:
      "Automatically alerts teams when any Circuit ID fails across vendors, gives operators a unified frontend dashboard, and reduces repetitive manual checks.",
    roleSummary:
      "Built Circuit ID failure auto-email automation, created the React.js frontend dashboard with backend API integration, configured UA user services in the database, and supported daily telecom operations and documentation.",
    contributions: [
      {
        number: "01",
        title: "Circuit ID Failure Auto-Email",
        description:
          "Worked on automation that automatically generates and sends email alerts whenever any Circuit ID fails across ECI, Nokia, MPLS, or Tejas vendors.",
      },
      {
        number: "02",
        title: "Frontend Dashboard & API Integration",
        description:
          "Created the React.js frontend dashboard and integrated backend REST APIs so teams can monitor job status and failures in one place.",
      },
      {
        number: "03",
        title: "Database & UA User Services",
        description:
          "Supported database operations by creating and configuring services for users in Unified Assurance (UA) along with SQL verification checks.",
      },
      {
        number: "04",
        title: "Daily Telecom Operations",
        description:
          "Supported day-to-day telecom operations through shift monitoring, server log analysis, and failure troubleshooting.",
      },
      {
        number: "05",
        title: "Technical Documentation",
        description:
          "Prepared and maintained clear operational and automation documentation for ongoing support and handover.",
      },
    ],
    problemsSolved: [
      {
        title: "Missed Circuit ID Failures",
        solution:
          "Automated email generation whenever a Circuit ID fails across any vendor, ensuring faster detection without manual terminal checks.",
      },
      {
        title: "Fragmented Monitoring Views",
        solution:
          "Created a React.js frontend dashboard integrated with backend APIs so operators get clear visibility into network job execution.",
      },
      {
        title: "Manual UA Service Provisioning",
        solution:
          "Supported database setup by creating user services in Unified Assurance (UA) and streamlining SQL-based verification checks.",
      },
      {
        title: "Stuck & Failed Processes",
        solution:
          "Improved identification of stuck and failed processes across ECI, Nokia, MPLS, and Tejas through automated job tracking.",
      },
      {
        title: "Manual Client Status Reports",
        solution:
          "Reduced manual effort in log analysis and report preparation, supporting consistent and timely client reporting.",
      },
    ],
    architectureHighlights: [
      "Automated Circuit ID failure email alerts across ECI, Nokia, MPLS, and Tejas",
      "React.js monitoring dashboard integrated with backend REST APIs",
      "Database support & user service creation in Unified Assurance (UA)",
      "Automated network job monitoring, log analysis, and operational documentation",
    ],
    metrics: [
      { label: "Alerts", value: "Auto Email" },
      { label: "Vendors", value: "ECI / Nokia / Tejas" },
      { label: "Reporting", value: "Automated" },
      { label: "Role", value: "Co-Author & Dev" },
    ],
    homeStack: ["React.js", "Java", "Spring Boot", "SQL", "OSS/BSS"],
    stack: [
      "React.js",
      "Java",
      "Spring Boot",
      "REST APIs",
      "OSS / BSS",
      "SQL",
      "Linux",
    ],
    liveUrl: "/experience",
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
      "My final-year B.Tech project built with an Electron + React desktop interface, a Python FastAPI backend, and a MySQL/SQLite database. It helps bank staff scan paper cheques, read key details automatically, detect digital image manipulation or forged signatures, and safely approve valid cheques fast.",
    impact:
      "Caught 100% of test fraud cases while auto-approving over 91% of genuine cheques in about 1.85 seconds—with clear visual explanations for bank reviewers.",
    roleSummary:
      "Co-built the cheque scanning & OCR pipeline, FastAPI backend, Electron/React desktop app, AI signature check, digital image manipulation detection, and tamper-proof audit log.",
    problemsSolved: [
      {
        title: "Slow Manual Cheque Checking",
        solution:
          "Automatically checks scan clarity, reads IFSC codes, account numbers, and written amounts using OCR, and verifies bank rules in under 2 seconds.",
      },
      {
        title: "Digital Image Manipulation",
        solution:
          "Detects edited or doctored cheque scans—catching pixel tampering, copy-move alterations, altered amounts, and compression inconsistencies before approval.",
      },
      {
        title: "Detecting Fake Signatures Without Sharing Customer Data",
        solution:
          "Uses privacy-safe AI signature matching so banks can verify customer signatures accurately without ever sharing private signature images between banks.",
      },
      {
        title: "Clear Decisions & Tamper-Proof Records",
        solution:
          "Shows tellers exactly why a cheque was flagged (digital image manipulation, ink tampering, signature mismatch, duplicate scan) and saves every decision in a tamper-proof digital log.",
      },
    ],
    architectureHighlights: [
      "Desktop App: Electron + React UI connected to a fast Python FastAPI backend and MySQL/SQLite database",
      "Smart OCR Reader: Accurately reads IFSC codes, account numbers, and Indian Rupees in words & figures",
      "Digital Image Manipulation & Signature Check: Spots edited scans, pixel/ink tampering, duplicate cheques, and forged signatures",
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
    repoUrl: "https://github.com/shrijittapare/LastProject",
    accentLabel: "AI / FinTech",
  },
];

export const SKILLS_LIST: string[] = [
  "Python",
  "SQL",
  "React.js",
  "REST APIs",
  "FastAPI",
  "Linux",
  "Redis",
  "Docker",
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: "#01",
    category: "Languages & Core CS",
    subtitle: "Strong algorithmic and object-oriented engineering foundations.",
    skills: [
      { name: "Python", level: 92, note: "FastAPI, Celery, OCR pipelines & ML" },
      { name: "SQL & DBMS", level: 88, note: "MySQL, SQLite, relational modeling & polling" },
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
    a: "Software Developer, Full-Stack Developer (React / Python / FastAPI), and Backend, AI, or Telecom Automation Engineering roles.",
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
