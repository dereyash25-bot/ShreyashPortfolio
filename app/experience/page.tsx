import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PillButton } from "@/components/PillButton";
import {
  EDUCATION,
  EXPERIENCES,
  SITE_CONFIG,
  type ExperienceCertificate,
} from "@/data/portfolio";

function CertificateBox({ certificate }: { certificate: ExperienceCertificate }) {
  return (
    <div className="mt-5 border-t border-white/[0.06] pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#141414] p-4">
        <div className="min-w-0">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF4D00]">
            Completion Certificate
          </span>
          <h5 className="mt-1 text-sm font-bold text-white">
            {certificate.title}
          </h5>
          <p className="mt-0.5 text-xs text-zinc-400">
            {certificate.issuer} · {certificate.duration}
          </p>
        </div>
        {certificate.url && (
          <PillButton
            href={certificate.url}
            label="Certificate"
            variant="orange"
            size="sm"
            external
            className="shrink-0"
          />
        )}
      </div>
    </div>
  );
}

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

                  {exp.highlights.length > 0 && (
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
                  )}

                  {exp.tracks && exp.tracks.length > 0 && (
                    <div className="mt-6 space-y-5">
                      {exp.tracks.map((track) => (
                        <div
                          key={track.id}
                          className="rounded-2xl border border-white/[0.08] bg-[#181818] p-5 transition-colors hover:border-[#FF4D00]/35 sm:p-6"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-lg font-bold tracking-tight text-white">
                              {track.title}
                            </h4>
                            <span className="inline-block rounded-full bg-[#FF4D00]/15 px-3 py-0.5 font-mono text-xs font-semibold text-[#FF621F]">
                              {track.period}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                            {track.summary}
                          </p>
                          <ul className="mt-4 space-y-2">
                            {track.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4D00]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {track.skills && track.skills.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {track.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}

                          {track.certificate && (
                            <CertificateBox certificate={track.certificate} />
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {exp.certificate && (
                    <CertificateBox certificate={exp.certificate} />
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
