"use client";

import { useState, type FormEvent } from "react";
import { PillButton } from "@/components/PillButton";
import { SITE_CONFIG } from "@/data/portfolio";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormspreeResponse {
  ok?: boolean;
  error?: string;
  errors?: Array<{ message?: string }>;
}

/** Resolves the Formspree submission endpoint from an ID or full URL. */
function resolveFormspreeEndpoint(rawValue: string): string {
  return rawValue.startsWith("https://")
    ? rawValue
    : `https://formspree.io/f/${rawValue}`;
}

/** Client-side contact form backed by Formspree with validation and loading feedback. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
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

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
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

    setError("");
    setSending(true);
    try {
      const response = await fetch(resolveFormspreeEndpoint(rawFormspreeId), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _subject: `[Portfolio] Message from ${trimmedName}`,
        }),
      });

      const data = (await response
        .json()
        .catch(() => null)) as FormspreeResponse | null;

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

  return (
    <div className="rounded-3xl border border-white/[0.08] bg-[#131313] p-6 sm:p-8">
      {submitted ? (
        <div className="space-y-4 py-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FF4D00]/20 text-2xl text-[#FF4D00]">
            ✓
          </div>
          <h2 className="text-2xl font-bold text-white">Message Received!</h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-zinc-400">
            Thanks, <span className="text-white">{name}</span>. Your message has
            been sent. For immediate follow-up, you can also email{" "}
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
            <p className="text-xs font-medium text-[#FF621F]">{error}</p>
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
  );
}
