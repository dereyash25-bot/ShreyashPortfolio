"use client";

import { useState } from "react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectCaseStudyModal } from "./ProjectCaseStudyModal";

const CATEGORIES: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Full-Stack",
  "Automation",
  "AI & Desktop",
];

/** Interactive filter pills, project card grid, and Case Study modal container. */
export function ProjectsClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectItem["category"]
  >("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <>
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

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={setActiveProject}
          />
        ))}
      </div>

      {activeProject && (
        <ProjectCaseStudyModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </>
  );
}
