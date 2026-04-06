"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    data.delete("_hp");
    try {
      const res = await fetch("https://formspree.io/f/mpqokvpv", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) { setStatus("success"); form.reset(); }
      else { setStatus("error"); }
    } catch { setStatus("error"); }
  }

  const inputClass =
    "w-full border border-border-subtle rounded-sm px-4 py-3 text-sm font-body text-fg-primary bg-white focus:outline-none focus:border-accent-primary transition-colors";

  return (
    <>
      <h2 className="font-heading text-2xl font-bold text-fg-primary mb-6">
        Send a Message
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Honeypot */}
        <input
          type="text"
          name="_hp"
          tabIndex={-1}
          autoComplete="off"
          style={{ position: "absolute", opacity: 0, pointerEvents: "none" }}
        />

        <input type="text" name="name" placeholder="Name" required className={inputClass} />
        <input type="email" name="email" placeholder="Email" required className={inputClass} />
        <input type="tel" name="phone" placeholder="Phone (optional)" className={inputClass} />
        <select name="interest" className={inputClass} defaultValue="">
          <option value="" disabled>I&apos;m interested in...</option>
          <option value="Products">Products</option>
          <option value="Glamour Demo">Glamour Demo</option>
          <option value="Become a Distributor">Become a Distributor</option>
        </select>
        <textarea
          name="message"
          placeholder="Message"
          required
          rows={5}
          className={inputClass}
          style={{ minHeight: "120px" }}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-accent-kiss text-white rounded-sm px-10 py-4 text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        {status === "success" && (
          <p className="text-sm text-green-700 font-body font-medium">
            Thank you! We&apos;ll be in touch soon.
          </p>
        )}
        {status === "error" && (
          <p className="text-sm text-accent-kiss font-body font-medium">
            Something went wrong. Please try again or call us directly.
          </p>
        )}
      </form>
    </>
  );
}
