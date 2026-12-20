import { PillButton } from "@/components/PillButton";
import type {
  ExperienceCertificate,
  ExperienceItem,
  ExperienceTrack,
} from "@/data/portfolio";

/** Renders a certificate callout box with a link to view the PDF. */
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

/** Renders a sub-project card inside an internship experience entry. */
function ExperienceTrackCard({ track }: { track: ExperienceTrack }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#181818] p-5 transition-colors hover:border-[#FF4D00]/35 sm:p-6">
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

      {track.certificate && <CertificateBox certificate={track.certificate} />}
    </div>
  );
}

/** Renders a timeline card for a work or internship experience entry. */
export function ExperienceCard({
  experience,
  isCurrent,
}: {
  experience: ExperienceItem;
  isCurrent: boolean;
}) {
  return (
    <article className="relative rounded-3xl border border-white/[0.08] bg-[#131313] p-6 transition-colors hover:border-[#FF4D00]/40 sm:p-8">
      <span
        className={`absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-[#080808] sm:-left-[39px] ${
          isCurrent
            ? "bg-[#FF4D00] shadow-[0_0_12px_#FF4D00]"
            : "bg-zinc-500"
        }`}
        aria-hidden="true"
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#FF4D00]/15 px-3 py-0.5 font-mono text-xs font-semibold text-[#FF621F]">
              {experience.period}
            </span>
            <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-zinc-400">
              {experience.type} · {experience.location}
            </span>
          </div>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
            {experience.role}
          </h3>
          <p className="text-sm font-medium text-zinc-300">
            {experience.company}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
        {experience.summary}
      </p>

      {experience.highlights.length > 0 && (
        <ul className="mt-5 space-y-2.5">
          {experience.highlights.map((item) => (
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

      {experience.tracks && experience.tracks.length > 0 && (
        <div className="mt-6 space-y-5">
          {experience.tracks.map((track) => (
            <ExperienceTrackCard key={track.id} track={track} />
          ))}
        </div>
      )}

      {experience.certificate && (
        <CertificateBox certificate={experience.certificate} />
      )}
    </article>
  );
}
