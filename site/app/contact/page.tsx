import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";
import { getForm, GONZO_API_BASE, GONZO_ORG_SLUG } from "@/lib/gonzo";
import GonzoForm from "@/app/components/gonzo-form";

export default async function ContactPage() {
  const form = await getForm("contact");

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
        <p className="text-xs font-medium tracking-[3px] text-accent-primary font-body mb-3">GET IN TOUCH</p>
        <h1 className="font-heading text-4xl font-bold text-fg-inverse mb-2">Connect with Lee</h1>
        <p className="text-base text-fg-inverse-muted font-body">
          Questions about products, demos, or becoming a distributor? Let&apos;s talk.
        </p>
      </section>

      {/* Contact Body */}
      <section className="w-full px-6 md:px-[60px] py-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">
          {/* Form */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-fg-primary mb-6">Send a Message</h2>
            {form ? (
              <GonzoForm
                form={form}
                apiBase={GONZO_API_BASE}
                orgSlug={GONZO_ORG_SLUG}
              />
            ) : (
              <p className="text-fg-secondary text-sm">
                Our online form is temporarily unavailable. Please email{" "}
                <a href="mailto:lee@eearena.com" className="text-accent-primary hover:underline">
                  lee@eearena.com
                </a>
                {" "}directly.
              </p>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <h2 className="font-heading text-[28px] font-bold text-fg-primary mb-1">Lee Blakeney</h2>
            <p className="text-sm text-accent-primary font-body font-medium mb-4">Independent SeneGence Distributor</p>
            <p className="text-base text-fg-secondary font-body leading-relaxed mb-8">
              With a passion for long-lasting beauty and anti-aging skincare, Lee helps clients find the
              perfect SeneGence products for their needs. From personalized consultations to Glamour Demos,
              she&apos;s here to guide you through the full product line.
            </p>

            <div className="bg-surface-secondary rounded-lg p-6">
              <h3 className="font-heading text-lg font-bold text-fg-primary mb-2">Book a Glamour Demo</h3>
              <p className="text-sm text-fg-secondary font-body leading-relaxed mb-3">
                Host a Glamour Demo and earn exclusive hostess discounts on your personal order. Invite friends,
                try products together, and discover your new favorites.
              </p>
              <div className="text-sm text-fg-secondary font-body space-y-1">
                <p><span className="font-semibold text-fg-primary">$1\u2013$300 in sales:</span> 10% off your order</p>
                <p><span className="font-semibold text-fg-primary">$301\u2013$600:</span> 20% off your order</p>
                <p><span className="font-semibold text-fg-primary">$601+:</span> 30% off your order</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
