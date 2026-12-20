import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfoCard } from "@/components/contact/ContactInfoCard";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Contact — Shreyash Dere",
  description:
    "Contact Shreyash S. Dere for software developer roles, full-stack projects, or engineering collaborations.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-white">
      <Navbar variant="page" />

      <main className="page-ambient-glow flex-1">
        <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Contact Me
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Have a project in mind or an open engineering role? Send a message
              below or reach out directly.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="space-y-6 lg:col-span-5">
              <ContactInfoCard />
            </div>
          </div>
        </div>
      </main>

      <Footer showCtaBanner={false} />
    </div>
  );
}
