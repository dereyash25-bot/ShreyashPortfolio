import type { Metadata } from "next";
import { ExperienceCard } from "@/components/experience/ExperienceCard";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PillButton } from "@/components/PillButton";
import { EDUCATION, EXPERIENCES, SITE_CONFIG } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience — Shreyash Dere",
  description:
    "Work experience, telecom OSS internship at Teliolabs Communication, and academic education of Shreyash S. Dere.",
};

const STATS = [
  { label: "Internship Experience", value: "6 Months" },
  { label: "Major Projects", value: "3+" },
  { label: "Degree", value: "B.Tech CSE" },
];

export default function ExperiencePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-white">
      <Navbar variant="page" />

      <main className="page-ambient-glow flex-1">
        <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20">
          {/* Page Header */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                Experience &amp; Education
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
                Hands-on software development and enterprise telecom OSS
                operations experience across React.js, Python, and REST APIs.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PillButton
                href={SITE_CONFIG.githubUrl}
                label="GitHub"
                variant="orange"
                external
              />
              <PillButton
                href={SITE_CONFIG.naukriUrl}
                label="Naukri"
                variant="outline"
                external
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/[0.08] bg-[#121212] p-5"
              >
                <p className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-zinc-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Experience Timeline */}
          <section className="mt-16 space-y-6" aria-label="Work history">
            <h2 className="text-xl font-bold tracking-tight text-white">
              Internship &amp; Work History
            </h2>

            <div className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-8">
              {EXPERIENCES.map((exp, idx) => (
                <ExperienceCard
                  key={exp.id}
                  experience={exp}
                  isCurrent={idx === 0}
                />
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mt-16" aria-label="Education">
            <h2 className="text-xl font-bold tracking-tight text-white">
              Education
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-3xl border border-white/[0.08] bg-[#121212] p-7"
                >
                  <span className="font-mono text-xs font-semibold text-[#FF4D00]">
                    {edu.period}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-300">
                    {edu.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
