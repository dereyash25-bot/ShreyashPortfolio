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

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption: string;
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
  screenshots?: ProjectScreenshot[];
  problemsSolved: ProjectProblem[];
  architectureHighlights: string[];
  metrics: ProjectMetric[];
  homeStack?: string[];
  stack: string[];
  liveUrl: string;
  repoUrl?: string;
  accentLabel: string;
}
