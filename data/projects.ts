import type { ProjectItem } from "./types";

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
    screenshots: [
      {
        src: "/images/projects/chequeshield-overview.jpg",
        title: "Overview Dashboard",
        caption:
          "Auditor clearing queue, cleared volume metrics, and real-time risk distribution.",
      },
      {
        src: "/images/projects/chequeshield-scan.jpg",
        title: "Scan & Ingest",
        caption:
          "CTS-2010 cheque upload with dual-pass OCR and spatial anchoring.",
      },
      {
        src: "/images/projects/chequeshield-inspector.jpg",
        title: "Spatial & Forensic Inspector",
        caption:
          "Template anchor detection, ELA tampering index, and biometric signature check.",
      },
      {
        src: "/images/projects/chequeshield-customers.jpg",
        title: "Customer & Specimen Registry",
        caption:
          "Account holder directory, chequebook issuance status, and specimen signatures.",
      },
    ],
  },
];
