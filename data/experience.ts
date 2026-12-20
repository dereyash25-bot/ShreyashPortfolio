import type { EducationItem, ExperienceItem } from "./types";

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
          url: "/certificates/Telio_Talent_Internship_Certificate.pdf",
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
    institution:
      "Prof. Ram Meghe Institute of Technology & Research, Amravati",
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
