"use client";

import { useState, type FormEvent } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PillButton } from "@/components/PillButton";
import { SITE_CONFIG } from "@/data/portfolio";

const INQUIRY_TYPES = ["Full-Time Role"];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    const rawFormspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim() ?? "";
    if (!rawFormspreeId) {
      setError(
        "Contact form is not configured yet (missing NEXT_PUBLIC_FORMSPREE_ID). Please email directly."
      );
      return;
    }

    const endpoint = rawFormspreeId.startsWith("https://")
      ? rawFormspreeId
      : `https://formspree.io/f/${rawFormspreeId}`;

    setError("");
    setSending(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          inquiryType,
          message: trimmedMessage,
          _subject: `[Portfolio] ${inquiryType} from ${trimmedName}`,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        errors?: Array<{ message?: string }>;
      } | null;

      if (!response.ok || data?.ok === false) {
        const formspreeError =
          data?.errors
            ?.map((item) => item.message)
            .filter(Boolean)
            .join(", ") || data?.error;
        setError(
          formspreeError || "Could not send your message. Please try again."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error while sending message. Please try again.");
    } finally {
      setSending(false);
    }
  }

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
    <div className="min-h-screen flex flex-col bg-[#080808] text-white">
      <Navbar variant="page" />

      <main className="page-ambient-glow flex-1">
        <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20">
          {/* Header */}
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
            {/* Left Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/[0.08] bg-[#131313] p-6 sm:p-8">
                {submitted ? (
                  <div className="space-y-4 py-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FF4D00]/20 text-2xl text-[#FF4D00]">
                      ✓
                    </div>
                    <h2 className="text-2xl font-bold text-white">
                      Message Received!
                    </h2>
                    <p className="mx-auto max-w-md text-sm leading-relaxed text-zinc-400">
                      Thanks, <span className="text-white">{name}</span>. Your{" "}
                      <span className="text-[#FF621F]">{inquiryType}</span>{" "}
                      inquiry has been sent. For immediate follow-up, you can
                      also email{" "}
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="underline decoration-[#FF4D00] underline-offset-4 hover:text-white"
                      >
                        {SITE_CONFIG.email}
                      </a>
                      .
                    </p>
                    <PillButton
                      label="Send Another Message"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setMessage("");
                      }}
                    />
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Inquiry Type
                      </label>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {INQUIRY_TYPES.map((type) => {
                          const active = inquiryType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setInquiryType(type)}
                              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.97] ${
                                active
                                  ? "bg-[#FF4D00] text-white"
                                  : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25"
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John Doe"
                          className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0b0b0b] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#FF4D00] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0b0b0b] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#FF4D00] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-zinc-400"
                      >
                        Project or Role Details
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your timeline, goals, or team..."
                        className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-[#0b0b0b] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#FF4D00] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-medium text-[#FF621F]">
                        {error}
                      </p>
                    )}

                    <PillButton
                      type="submit"
                      label={sending ? "Sending..." : "Send Message"}
                      variant="orange"
                      disabled={sending}
                    />
                  </form>
                )}
              </div>
            </div>

            {/* Right Contact Info */}
            <div className="space-y-6 lg:col-span-5">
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
            </div>
          </div>
        </div>
      </main>

      <Footer showCtaBanner={false} />
    </div>
  );
}
