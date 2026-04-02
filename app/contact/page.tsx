"use client";

import { useState } from "react";
import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    if (formData.get("_hp")) return;

    setStatus("sending");

    try {
      const res = await fetch("https://forms.kennethjackson.tech/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          site_id: "lipsxoxo",
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone") || "",
          subject: formData.get("interest") || "",
          message: formData.get("message"),
        }),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full border border-border-subtle rounded-sm px-4 py-3 text-sm font-body text-fg-primary bg-white focus:outline-none focus:border-accent-primary transition-colors";

  return (
    <>
      <Navigation activePage="CONTACT" />

      {/* Hero */}
      <section
        className="w-full flex flex-col items-center justify-center text-center px-6"
        style={{
          minHeight: "200px",
          background: "linear-gradient(to bottom, var(--surface-inverse), var(--surface-inverse-light))",
        }}
      >
        <p className="text-xs font-medium tracking-[3px] text-accent-primary font-body mb-3">
          GET IN TOUCH
        </p>
        <h1 className="font-heading text-4xl font-bold text-fg-inverse mb-2">
          Connect with Lee
        </h1>
        <p className="text-base text-fg-inverse-muted font-body">
          Questions about products, demos, or becoming a distributor? Let&apos;s talk.
        </p>
      </section>

      {/* Contact Body */}
      <section className="w-full px-6 md:px-[60px] py-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">
          {/* Form */}
          <div>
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

              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                className={inputClass}
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className={inputClass}
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone (optional)"
                className={inputClass}
              />
              <select name="interest" className={inputClass} defaultValue="">
                <option value="" disabled>
                  I&apos;m interested in...
                </option>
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
          </div>

          {/* Sidebar */}
          <div>
            <h2 className="font-heading text-[28px] font-bold text-fg-primary mb-1">
              Lee Blakeney
            </h2>
            <p className="text-sm text-accent-primary font-body font-medium mb-4">
              Independent SeneGence Distributor
            </p>
            <p className="text-base text-fg-secondary font-body leading-relaxed mb-8">
              With a passion for long-lasting beauty and anti-aging skincare, Lee
              helps clients find the perfect SeneGence products for their needs.
              From personalized consultations to Glamour Demos, she&apos;s here to
              guide you through the full product line.
            </p>

            <div className="bg-surface-secondary rounded-lg p-6">
              <h3 className="font-heading text-lg font-bold text-fg-primary mb-2">
                Book a Glamour Demo
              </h3>
              <p className="text-sm text-fg-secondary font-body leading-relaxed mb-3">
                Host a Glamour Demo and earn exclusive hostess discounts on your
                personal order. Invite friends, try products together, and
                discover your new favorites.
              </p>
              <div className="text-sm text-fg-secondary font-body space-y-1">
                <p>
                  <span className="font-semibold text-fg-primary">$1–$300 in sales:</span>{" "}
                  10% off your order
                </p>
                <p>
                  <span className="font-semibold text-fg-primary">$301–$600:</span>{" "}
                  20% off your order
                </p>
                <p>
                  <span className="font-semibold text-fg-primary">$601+:</span>{" "}
                  30% off your order
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
