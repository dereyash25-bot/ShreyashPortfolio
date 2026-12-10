import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PillButton } from "@/components/PillButton";
import { EDUCATION, EXPERIENCES, SITE_CONFIG } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience — Shreyash Dere",
  description:
    "Work experience, telecom OSS internship at Teliolabs, and academic education of Shreyash S. Dere.",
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
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-20">
          {/* Page Header */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#FF4D00]">
                Career Journey
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                Experience &amp; Education
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
                Hands-on software development and enterprise telecom OSS
                operations experience across React.js, Python, Java, and REST
                APIs.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PillButton
                href={SITE_CONFIG.resumeUrl}
                label="Resume PDF"
                variant="orange"
                external
              />
              <PillButton
                href="/contact"
                label="Contact Me"
                variant="outline"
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
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-white">
                Internship &amp; Work History
              </h2>
              <span className="font-mono text-xs text-[#FF4D00]">
                {EXPERIENCES.length} ROLE
              </span>
            </div>

            <div className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-8">
              {EXPERIENCES.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="relative rounded-3xl border border-white/[0.08] bg-[#131313] p-6 transition-colors hover:border-[#FF4D00]/40 sm:p-8"
                >
                  <span
                    className={`absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-[#080808] sm:-left-[39px] ${
                      idx === 0
                        ? "bg-[#FF4D00] shadow-[0_0_12px_#FF4D00]"
                        : "bg-zinc-500"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full bg-[#FF4D00]/15 px-3 py-0.5 font-mono text-xs font-semibold text-[#FF621F]">
                          {exp.period}
                        </span>
                        <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-zinc-400">
                          {exp.type} · {exp.location}
                        </span>
                      </div>
                      <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-zinc-300">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4D00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.certificate && (
                    <div className="mt-6 border-t border-white/[0.06] pt-5">
                      <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#181818] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                        <div>
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF4D00]">
                            Completion Certificate
                          </span>
                          <h4 className="mt-1 text-base font-bold text-white">
                            {exp.certificate.title}
                          </h4>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            {exp.certificate.issuer} · {exp.certificate.duration}
                          </p>
                        </div>
                        {exp.certificate.url && (
                          <PillButton
                            href={exp.certificate.url}
                            label="Certificate"
                            variant="orange"
                            size="sm"
                            external
                          />
                        )}
                      </div>
                    </div>
                  )}
                </article>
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
