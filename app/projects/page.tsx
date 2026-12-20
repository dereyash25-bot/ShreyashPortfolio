import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PillButton } from "@/components/PillButton";
import { ProjectsClient } from "@/components/projects/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects — Shreyash Dere",
  description:
    "Multi-tenant B2B BGV SaaS, enterprise telecom discovery & reporting automation, and AI forensic cheque verification.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-white">
      <Navbar variant="page" />

      <main className="page-ambient-glow flex-1">
        <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                Projects &amp; Builds
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
                Multi-tenant B2B BGV SaaS, enterprise telecom discovery &amp;
                reporting automation, and AI forensic cheque verification.
              </p>
            </div>
            <PillButton href="/contact" label="Get in touch" variant="orange" />
          </div>

          <ProjectsClient />
        </div>
      </main>

      <Footer />
    </div>
  );
}
