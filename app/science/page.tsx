import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";
import Button from "@/app/components/Button";

const stats = [
  { value: "23.3%", label: "Cellular Renewal" },
  { value: "54.2%", label: "Moisture Increase" },
  { value: "168%", label: "Collagen Synthesis" },
  { value: "45.1%", label: "Skin Smoothness" },
];

export default function SciencePage() {
  return (
    <>
      <Navigation activePage="THE SCIENCE" />

      {/* Hero */}
      <section
        className="w-full flex flex-col items-center justify-center text-center px-6 py-16"
        style={{
          minHeight: "280px",
          background: "linear-gradient(to bottom, var(--surface-inverse), var(--surface-inverse-light))",
        }}
      >
        <p className="text-xs font-medium tracking-[3px] text-accent-primary font-body mb-4">
          THE SCIENCE
        </p>
        <h1
          className="font-heading font-bold text-fg-inverse mb-4"
          style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
        >
          The SenePlex Complex Difference
        </h1>
        <p className="text-lg text-fg-inverse-muted max-w-[700px] font-body">
          Clinically proven anti-aging technology that powers every SeneGence product.
        </p>
      </section>

      {/* Stats Row */}
      <section className="w-full px-6 md:px-[60px] py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-surface-secondary rounded-lg p-8 text-center"
            >
              <p className="font-heading text-5xl font-bold text-accent-kiss">
                {stat.value}
              </p>
              <p className="text-sm text-fg-primary font-body font-medium mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Science Body */}
      <section className="w-full px-6 md:px-[60px] py-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-heading text-3xl font-bold text-fg-primary mb-6">
              What is SenePlex Complex?
            </h2>
            <p className="text-base text-fg-secondary font-body leading-relaxed mb-4">
              SenePlex Complex is SeneGence&apos;s proprietary anti-aging ingredient
              found in every product across the entire line. Developed by founder
              Joni Rogers-Kante, it&apos;s a kinetic enzyme technology that works at
              the cellular level to promote rapid cell renewal.
            </p>
            <p className="text-base text-fg-secondary font-body leading-relaxed mb-6">
              Unlike surface-level treatments that temporarily mask the signs of
              aging, SenePlex Complex works from within to accelerate the skin&apos;s
              natural renewal process. Clinical studies have demonstrated
              significant improvements in cellular turnover, moisture retention,
              collagen production, and overall skin smoothness.
            </p>

            <h3 className="font-heading text-2xl font-bold text-fg-primary mb-4">
              How It Works
            </h3>
            <p className="text-base text-fg-secondary font-body leading-relaxed mb-4">
              SenePlex Complex uses a unique kinetic enzyme delivery system that
              penetrates the skin&apos;s surface to reach the deeper cellular layers
              where aging begins. By accelerating cell turnover by 23.3%, it
              helps the skin continuously regenerate fresher, younger-looking
              cells.
            </p>
            <p className="text-base text-fg-secondary font-body leading-relaxed">
              This technology is consistent across all SeneGence product lines
              &mdash; from skincare and cosmetics to LipSense and body care
              &mdash; meaning every product you use contributes to the
              anti-aging benefits.
            </p>
          </div>

          <div className="flex items-start justify-center">
            <div className="w-full h-[400px] rounded-xl bg-border-subtle" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full bg-surface-inverse px-6 md:px-[60px] py-[80px] text-center">
        <h2 className="font-heading text-3xl font-bold text-fg-inverse mb-4">
          Experience the Science Yourself
        </h2>
        <p className="text-base text-fg-inverse-muted font-body max-w-[600px] mx-auto mb-8">
          Book a complimentary Glamour Demo with Lee and see the SenePlex
          Complex difference on your own skin.
        </p>
        <Button variant="primary" href="/contact">
          Book a Demo
        </Button>
      </section>

      <Footer />
    </>
  );
}
