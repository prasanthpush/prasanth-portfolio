"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-accent";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (response.ok && result.ok) {
        setStatus("sent");
        form.reset();
        return;
      }

      // No mail provider wired up yet — hand the message to the visitor's
      // own email client so the enquiry still reaches the inbox.
      if (result.error === "MAIL_NOT_CONFIGURED") {
        const subject = encodeURIComponent(data.subject || "Portfolio enquiry");
        const body = encodeURIComponent(
          `${data.message}\n\n— ${data.name}\n${data.email}`,
        );
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
        setStatus("sent");
        return;
      }

      setStatus("error");
      setError(result.error ?? "Something went wrong. Please email me directly.");
    } catch {
      setStatus("error");
      setError("Network error. Please email me directly.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-surface p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">
            Your name
          </span>
          <input name="name" required minLength={2} placeholder="Jane Cooper" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">
            Email
          </span>
          <input
            name="email"
            type="email"
            required
            placeholder="jane@company.com"
            className={field}
          />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-2 block font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">
          Subject
        </span>
        <input name="subject" placeholder="New WooCommerce build" className={field} />
      </label>

      <label className="mt-4 block">
        <span className="mb-2 block font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">
          Message
        </span>
        <textarea
          name="message"
          required
          minLength={10}
          rows={5}
          placeholder="Tell me about the project, the timeline and what success looks like."
          className={`${field} resize-y`}
        />
      </label>

      {/* Honeypot: visually hidden, never focusable. */}
      <input
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="pointer-events-none absolute left-[-9999px] size-0 opacity-0"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 font-medium text-white transition-[filter,transform] duration-300 hover:brightness-110 active:scale-[0.99] disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send className="size-4" />
            Send message
          </>
        )}
      </button>

      <AnimatePresence>
        {status === "sent" ? (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400"
          >
            <CheckCircle2 className="size-4" />
            Thanks — your message is on its way. I&apos;ll reply within a day.
          </motion.p>
        ) : null}
        {status === "error" && error ? (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex items-center gap-2 text-sm text-rose-600 dark:text-rose-400"
          >
            <TriangleAlert className="size-4" />
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </form>
  );
}
