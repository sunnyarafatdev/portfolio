"use client";

import { useState, FormEvent } from "react";
import { siteConfig } from "@/lib/site";

// Same request as before: POST /api/contact with { name, email, message }.
export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/80 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 transition";

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8 space-y-5 text-ink">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold mb-1.5">Name</label>
          <input type="text" id="name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold mb-1.5">Email</label>
          <input type="email" id="email" name="email" required autoComplete="email" placeholder="you@example.com" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-semibold mb-1.5">Message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="What are you working on, and how can I help?"
          className={`${field} resize-none`}
        />
      </div>
      <button type="submit" disabled={status === "sending"} className="btn-dark w-full disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p aria-live="polite" className="text-sm text-center min-h-[1.25rem]">
        {status === "sent" && <span className="text-emerald-700">Thanks — your message is on its way.</span>}
        {status === "error" && (
          <span className="text-rose-700">Couldn&apos;t send that — email me directly at {siteConfig.email}.</span>
        )}
      </p>
    </form>
  );
}
