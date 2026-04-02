import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";
import Button from "@/app/components/Button";

const categoryCards = [
  { name: "Skincare", desc: "Anti-aging skincare powered by SenePlex Complex", bg: "bg-surface-secondary" },
  { name: "LipSense", desc: "Long-lasting lip color that stays up to 18 hours", bg: "bg-accent-secondary" },
  { name: "Cosmetics", desc: "Full coverage cosmetics with anti-aging benefits", bg: "bg-accent-primary" },
  { name: "Body & Sun", desc: "Nourishing body care and sun protection essentials", bg: "bg-accent-kiss/20" },
];

const stats = [
  { value: "23.3%", label: "Cellular Renewal" },
  { value: "54.2%", label: "Moisture Increase" },
  { value: "168%", label: "Collagen Synthesis" },
  { value: "45.1%", label: "Skin Smoothness" },
];

export default function Home() {
  return (
    <>
      <Navigation activePage="" />

      {/* Hero */}
      <section
        className="w-full flex flex-col items-center justify-center text-center px-6 py-20"
        style={{
          minHeight: "560px",
          background: "linear-gradient(to bottom, var(--surface-inverse), var(--surface-inverse-light))",
        }}
      >
        <p className="text-xs font-medium tracking-[3px] text-accent-primary font-body mb-4">
          INDEPENDENT SENEGENCE DISTRIBUTOR
        </p>
        <h1
          className="font-heading font-bold text-fg-inverse mb-6 whitespace-pre-line"
          style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
        >
          {"Long-Lasting Beauty,\nPowered by Science"}
        </h1>
        <p className="text-lg text-fg-inverse-muted max-w-[700px] font-body mb-8">
          Discover SeneGence&apos;s revolutionary anti-aging skincare, cosmetics,
          and the iconic LipSense lip color system &mdash; products that truly last.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="primary" href="/products">
            Shop Products
          </Button>
          <Button variant="outline" href="/contact">
            Book a Demo
          </Button>
        </div>
      </section>

      {/* Category Cards */}
      <section className="w-full bg-surface-primary px-6 md:px-[60px] py-[80px]">
        <h2 className="font-heading text-4xl font-bold text-fg-primary text-center mb-12">
          Explore Our Collections
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {categoryCards.map((card) => (
            <div key={card.name} className="rounded-lg bg-surface-secondary overflow-hidden">
              <div className={`w-full h-[180px] ${card.bg}`} />
              <div className="p-5">
                <h3 className="font-heading text-xl font-bold text-fg-primary">
                  {card.name}
                </h3>
                <p className="text-[13px] text-fg-secondary font-body mt-1">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Science Teaser */}
      <section className="w-full bg-surface-inverse px-6 md:px-[60px] py-[80px] text-center">
        <p className="text-xs font-medium tracking-[3px] text-accent-primary font-body mb-4">
          THE SCIENCE BEHIND THE BEAUTY
        </p>
        <h2 className="font-heading text-4xl font-bold text-fg-inverse mb-4">
          Powered by SenePlex Complex
        </h2>
        <p className="text-base text-fg-inverse-muted max-w-[700px] mx-auto font-body mb-12">
          SeneGence&apos;s proprietary SenePlex Complex is the anti-aging
          ingredient that powers every product in the line &mdash; clinically
          proven to deliver measurable results in cellular renewal, moisture
          retention, and collagen synthesis.
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-[40px] font-bold text-accent-primary">
                {stat.value}
              </p>
              <p className="text-[13px] text-fg-inverse-muted font-body mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-surface-secondary px-6 md:px-[60px] py-[80px] text-center">
        <h2 className="font-heading text-[32px] font-bold text-fg-primary mb-4">
          Ready to Experience the Difference?
        </h2>
        <p className="text-base text-fg-secondary font-body max-w-[600px] mx-auto mb-8">
          Whether you&apos;re looking for long-lasting lip color, anti-aging skincare,
          or a complete beauty routine, Lee is here to help you find your perfect match.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" href="/contact">
            Contact Lee
          </Button>
          <Button variant="secondary" href="/products">
            View Products
          </Button>
        </div>
      </section>

      <Footer />
    </>
  );
}
