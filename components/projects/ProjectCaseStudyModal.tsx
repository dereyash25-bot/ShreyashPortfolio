"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCaseStudyModalProps {
  project: ProjectItem;
  onClose: () => void;
}

/** Accessible case-study modal displaying project details, contributions, screenshots, and impact. */
export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#121212] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs font-semibold text-[#FF4D00]">
            {project.number} · {project.category} · {project.year}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
          >
            Close ✕
          </button>
        </div>

        <h2
          id="modal-project-title"
          className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
        >
          {project.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          {project.description}
        </p>

        {project.contributions && project.contributions.length > 0 && (
          <div className="mt-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF4D00]">
              My Contributions
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.contributions.map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl border border-white/[0.07] bg-[#161616] p-4 transition-colors hover:border-[#FF4D00]/35"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#FF4D00]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FF621F]">
                      {item.number}
                    </span>
                    <h4 className="text-sm font-bold text-white">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.screenshots && project.screenshots.length > 0 && (
          <div className="mt-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF4D00]">
              Application Screenshots
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot) => (
                <a
                  key={shot.src}
                  href={shot.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161616] transition-colors hover:border-[#FF4D00]/45"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.07] bg-[#0c0c0c]">
                    <Image
                      src={shot.src}
                      alt={`${project.title} — ${shot.title}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 420px"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-white group-hover:text-[#FF621F]">
                        {shot.title}
                      </h4>
                      <span className="font-mono text-[11px] text-zinc-400 group-hover:text-white">
                        Full view ↗
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {shot.caption}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FF4D00]">
            Problems Solved &amp; Business Impact
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.problemsSolved.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/[0.07] bg-[#161616] p-4"
              >
                <h4 className="text-sm font-bold text-white">{item.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {item.solution}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-white/10 pt-5">
          <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF4D00]">
            Tech Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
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
  );
}
