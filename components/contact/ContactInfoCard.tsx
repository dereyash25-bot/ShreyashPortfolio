"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/data/portfolio";

/** Direct contact details card with one-click email copy and social links. */
export function ContactInfoCard() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-3xl border border-white/[0.08] bg-[#131313] p-6 sm:p-7">
      <div className="space-y-5">
        <div>
          <p className="text-xs uppercase tracking-wider text-zinc-500">
            Direct Email
          </p>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-base font-semibold text-white hover:text-[#FF4D00]"
            >
              {SITE_CONFIG.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300 transition hover:border-[#FF4D00]/50 hover:text-white"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-4">
          <p className="text-xs uppercase tracking-wider text-zinc-500">
            Phone
          </p>
          <a
            href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`}
            className="mt-1 block text-sm font-medium text-zinc-200 hover:text-[#FF4D00]"
          >
            {SITE_CONFIG.phone}
          </a>
        </div>

        <div className="border-t border-white/[0.06] pt-4">
          <p className="text-xs uppercase tracking-wider text-zinc-500">
            Location
          </p>
          <p className="mt-1 text-sm font-medium text-zinc-200">
            {SITE_CONFIG.fullAddress}
          </p>
        </div>

        <div className="border-t border-white/[0.06] pt-4">
          <p className="text-xs uppercase tracking-wider text-zinc-500">
            Social Profiles
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {SITE_CONFIG.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-[#FF4D00] hover:text-white"
              >
                {social.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
