import type { NavItem, Pillar } from "./types";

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
  githubUrl: "https://github.com/dereyash25-bot",
  socials: [
    { label: "Naukri", href: "https://www.naukri.com" },
    { label: "GitHub", href: "https://github.com/dereyash25-bot" },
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
    subtitle: "Python, SQL, React.js, FastAPI, Linux, Git & API testing.",
    href: "/skills",
    cta: "Inspect Skills",
  },
];
