import Link from "next/link";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { PillButton } from "./PillButton";

interface FooterProps {
  showCtaBanner?: boolean;
}

export function Footer({ showCtaBanner = true }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-white/[0.07] bg-[#080808]">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
        {/* Top CTA Banner */}
        {showCtaBanner && (
          <div className="relative mb-12 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111111] p-8 sm:p-12">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FF4D00]/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF4D00]">
                  Start a Conversation
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {SITE_CONFIG.aboutSubCta}
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Have an exciting product or team opening? Let&apos;s connect and
                  bring it to life.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <PillButton href="/contact" label="Contact Me" variant="orange" />
              </div>
            </div>
          </div>
        )}

        {/* Bottom Links */}
        <div
          className={`flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between ${
            showCtaBanner ? "border-t border-white/[0.06] pt-8" : ""
          }`}
        >
          <nav className="flex flex-wrap items-center gap-5" aria-label="Footer">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-zinc-400 transition hover:text-[#FF4D00]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-xs text-zinc-500">
            {SITE_CONFIG.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
