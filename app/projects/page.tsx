"use client";

import { useState } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PillButton } from "@/components/PillButton";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

const CATEGORIES: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Full-Stack",
  "Automation",
  "AI & Desktop",
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectItem["category"]
  >("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-white">
      <Navbar variant="page" />

      <main className="page-ambient-glow flex-1">
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-20">
          {/* Header */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#FF4D00]">
                Selected Work
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                Projects &amp; Builds
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
                Multi-tenant B2B BGV SaaS, enterprise telecom discovery &amp;
                reporting automation, and AI forensic cheque verification.
              </p>
            </div>
            <PillButton href="/contact" label="Get in touch" variant="orange" />
          </div>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.97] sm:text-sm ${
                    isSelected
                      ? "bg-[#FF4D00] text-white shadow-[0_6px_24px_rgba(255,77,0,0.3)]"
                      : "border border-white/10 bg-[#121212] text-zinc-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#131313] transition-all duration-200 hover:-translate-y-1 hover:border-[#FF4D00]/45"
              >
                <div className="relative h-40 overflow-hidden border-b border-white/[0.07] bg-gradient-to-br from-[#230b04] via-[#151515] to-[#0c0c0c] p-6">
                  <div
                    className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#FF4D00]/25 blur-2xl transition-transform duration-300 group-hover:scale-125"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#FF4D00]">
                      {project.number}
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-medium text-zinc-200">
                      {project.accentLabel}
                    </span>
                  </div>
                  <p className="relative z-10 mt-8 font-mono text-xs text-zinc-400">
                    {project.category} · {project.year}
                  </p>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-white">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                      <PillButton
                        label="Case Study"
                        variant="outline"
                        size="sm"
                        onClick={() => setActiveProject(project)}
                      />
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-zinc-400 transition hover:text-white"
                      >
                        GitHub ↗
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      {/* Rich Project Case Study Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#121212] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs font-semibold text-[#FF4D00]">
                {activeProject.number} · {activeProject.category} ·{" "}
                {activeProject.year}
              </span>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                Close ✕
              </button>
            </div>

            <h2
              id="modal-project-title"
              className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
            >
              {activeProject.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {activeProject.description}
            </p>

            {/* Contribution */}
            <div className="mt-5 rounded-2xl border border-[#FF4D00]/25 bg-[#FF4D00]/10 p-4 text-sm text-zinc-200">
              <strong className="text-[#FF621F]">Contribution: </strong>
              {activeProject.roleSummary}
            </div>

            {/* Problems Solved */}
            <div className="mt-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF4D00]">
                Problems Solved
              </h3>
              <div className="mt-3 space-y-3">
                {activeProject.problemsSolved.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/[0.07] bg-[#161616] p-4"
                  >
                    <h4 className="text-sm font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {item.solution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF4D00]">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
