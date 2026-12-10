import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PillButton } from "@/components/PillButton";
import { HERO_PILLARS, SKILLS_LIST } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Skills — Shreyash Dere",
  description: "Technical skills, frameworks, databases, and engineering craft.",
};

export default function SkillsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-white">
      <Navbar variant="page" />

      <main className="page-ambient-glow flex-1">
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-20">
          {/* Header */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#FF4D00]">
                Technical Capabilities
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                Skills &amp; Tooling
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
                A structured breakdown of the languages, frameworks, cloud
                platforms, and design practices I rely on to ship fast products.
              </p>
            </div>
            <PillButton href="/projects" label="See in Action" variant="orange" />
          </div>

          {/* Core Pillars (no explanations) */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-2xl border border-white/[0.08] bg-[#121212] p-5"
              >
                <span className="font-mono text-xs font-semibold text-[#FF4D00]">
                  {pillar.number}
                </span>
                <h2 className="mt-2 text-base font-bold text-white">
                  {pillar.title}
                </h2>
              </div>
            ))}
          </div>

          {/* Skills List — Python, Java, SQL, React.js, DSA first */}
          <section className="mt-12" aria-label="Skills list">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-white">
                Core Skills &amp; Technologies
              </h2>
              <span className="font-mono text-xs text-[#FF4D00]">
                {SKILLS_LIST.length} SKILLS
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {SKILLS_LIST.map((skill, index) => (
                <div
                  key={skill}
                  className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                    index < 5
                      ? "border-[#FF4D00]/45 bg-[#FF4D00]/10 text-white"
                      : "border-white/10 bg-[#121212] text-zinc-200 hover:border-[#FF4D00]/40"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
                  <span>{skill}</span>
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
