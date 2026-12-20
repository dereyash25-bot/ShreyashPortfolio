import { PillButton } from "@/components/PillButton";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

/** Renders a summary card for a project with a Case Study trigger and optional GitHub link. */
export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#131313] transition-all duration-200 hover:-translate-y-1 hover:border-[#FF4D00]/45">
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

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
            <PillButton
              label="Case Study"
              variant="outline"
              size="sm"
              onClick={() => onSelect(project)}
            />
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-white underline decoration-[#FF4D00] underline-offset-4 transition hover:text-[#FF621F]"
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
