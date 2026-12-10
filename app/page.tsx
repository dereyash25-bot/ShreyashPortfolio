import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PillButton } from "@/components/PillButton";
import {
  HERO_PILLARS,
  HOME_HIGHLIGHT_CARDS,
  PROJECTS,
  SITE_CONFIG,
  TECH_STRIP,
} from "@/data/portfolio";

export default function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-white">
      {/* Layered Rounded Hero + Tech Strip Transition (matching Folioblox Dark) */}
      <div className="w-full overflow-hidden rounded-b-[44px] border-b border-white/[0.06] bg-[#111111] sm:rounded-b-[56px]">
        {/* Full-Screen Fiery Orange-Red Hero Section with rounded bottom */}
        <section className="hero-gradient relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden rounded-b-[44px] sm:rounded-b-[56px]">
          {/* Ambient radial light overlays */}
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#ff7a2f]/40 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-[32%] top-[44%] h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6d1f]/25 blur-3xl"
            aria-hidden="true"
          />

          {/* Top Navigation Bar */}
          <div className="relative z-30 w-full">
            <Navbar variant="hero" />
          </div>

          {/* Hero Center Content — Balanced 40:60 Split, flush right & bottom */}
          <div className="relative z-10 grid w-full flex-1 grid-cols-1 items-stretch pl-6 pr-0 pt-2 pb-0 sm:pl-10 lg:grid-cols-[2fr_3fr] lg:gap-10 lg:pl-14 xl:pl-20">
            {/* Left 40%: Greeting, Display Title, CTA Buttons & Quick Stats */}
            <div className="flex flex-col justify-center pr-6 pb-10 pt-4 sm:pr-10 lg:pr-2 lg:pb-12 lg:pt-2">
              <p className="mb-3 text-base font-medium tracking-tight text-white/90 sm:text-lg">
                {SITE_CONFIG.headlineTop}
              </p>
              <h1 className="whitespace-pre-line text-5xl font-extrabold leading-[0.94] tracking-tight text-white sm:text-6xl xl:text-[4.85rem]">
                {SITE_CONFIG.headlineMain}
              </h1>

              {/* Action Buttons: Resume & Naukri */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <PillButton
                  href={SITE_CONFIG.resumeUrl}
                  label="Resume"
                  variant="white"
                  external
                />
                <PillButton
                  href={SITE_CONFIG.naukriUrl}
                  label="Naukri"
                  variant="glass"
                  external
                />
              </div>

              {/* Quick Stats Strip */}
              <div className="mt-10 grid max-w-md grid-cols-3 divide-x divide-white/20 border-t border-white/20 pt-5">
                <div className="pr-4">
                  <p className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    6 Months
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/75">
                    Experience
                  </p>
                </div>
                <div className="px-4">
                  <p className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    3+
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/75">
                    Projects
                  </p>
                </div>
                <div className="pl-4">
                  <p className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    B.Tech
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/75">
                    CSE &apos;27
                  </p>
                </div>
              </div>
            </div>

            {/* Right 60%: Clean Portrait Card flush to right & bottom */}
            <div className="h-full w-full self-stretch">
              <div className="group relative h-full min-h-[420px] w-full overflow-hidden rounded-tl-[44px] border-l border-t border-white/25 bg-[#140703] shadow-[-20px_-10px_60px_rgba(0,0,0,0.45)] sm:min-h-[480px] lg:min-h-[560px]">
                <Image
                  src="/images/profile-hero.jpg"
                  alt="Shreyash S. Dere portrait"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#120401]/80 via-[#120401]/25 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 rounded-tl-[44px] ring-1 ring-inset ring-white/15"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* Hero Bottom 4 Pillars — architectural frosted bar */}
          <div className="relative z-20 w-full border-t border-white/10 bg-gradient-to-t from-black/85 via-black/60 to-black/35 backdrop-blur-md">
            <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 gap-4 px-6 py-5 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10 lg:px-12">
              {HERO_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.number}
                  className={`space-y-1 ${
                    idx === 0
                      ? "lg:pr-6"
                      : idx === 3
                        ? "lg:pl-6"
                        : "lg:px-6"
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-[#FF773D]">
                    {pillar.number}
                  </span>
                  <h3 className="text-sm font-semibold tracking-tight text-white">
                    {pillar.number === "#01" ? "Full-Stack" : pillar.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dark Tech Strip aligned cleanly with page grid */}
        <div className="bg-[#111111]">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 py-7 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <p className="shrink-0 text-xs font-medium leading-snug text-zinc-400">
              Technologies &amp; Stack
              <br />
              Production Ready
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {TECH_STRIP.map((tech) => (
                <div
                  key={tech.name}
                  className="flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-3.5 py-1.5 text-xs font-semibold text-zinc-200 sm:text-sm"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.05] font-mono text-[11px] text-[#FF4D00]">
                    {tech.symbol}
                  </span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: "Behind the Craft" */}
      <section className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#FF4D00]">
              {SITE_CONFIG.aboutEyebrow}
            </p>
            <h2 className="mt-3 text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl">
              {SITE_CONFIG.aboutHeadline}
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-lg font-medium leading-relaxed text-zinc-200 sm:text-xl">
              {SITE_CONFIG.aboutBody}
            </p>
          </div>
        </div>

        {/* 3 Highlight Cards linking to dedicated pages */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HOME_HIGHLIGHT_CARDS.map((card, index) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#171717] to-[#121212] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF4D00]/45 hover:from-[#1b1b1b] hover:to-[#141414]"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${
                  index === 1
                    ? "bg-[#FF4D00]/25 opacity-75"
                    : "bg-white/[0.06] opacity-55"
                }`}
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#FF4D00]">
                  #{card.number} · {card.eyebrow}
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors group-hover:border-[#FF4D00] group-hover:bg-[#FF4D00] group-hover:text-white">
                  ↗
                </span>
              </div>

              <div className="relative z-10 mt-8 space-y-2">
                <h3 className="text-2xl font-bold tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {card.subtitle}
                </p>
                <p className="pt-2 text-xs font-semibold uppercase tracking-wider text-[#FF621F]">
                  {card.cta}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 3: Featured Projects Preview */}
      <section className="mx-auto w-full max-w-[1200px] px-5 pb-20 sm:px-8">
        <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#FF4D00]">
              Featured Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Selected Projects
            </h2>
          </div>
          <PillButton href="/projects" label="All Projects" variant="outline" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <Link
              key={project.id}
              href="/projects"
              className="group flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#151515] to-[#111111] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF4D00]/45 hover:from-[#191919] hover:to-[#131313]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#FF4D00]">
                    {project.number} · {project.category}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {project.year}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#FF621F]">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {project.tagline}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                {(project.homeStack ?? project.stack.slice(0, 3)).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
