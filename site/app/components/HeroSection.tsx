export default function HeroSection({
  eyebrow,
  title,
  subtitle,
  height = "200px",
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  height?: string;
  children?: React.ReactNode;
}) {
  return (
    <section
      className="w-full flex flex-col items-center justify-center text-center px-6"
      style={{
        minHeight: height,
        background: "linear-gradient(to bottom, var(--surface-inverse), var(--surface-inverse-light))",
      }}
    >
      <p className="text-xs font-medium tracking-[3px] text-accent-primary font-body mb-4">
        {eyebrow}
      </p>
      <h1
        className="font-heading font-bold text-fg-inverse mb-4 whitespace-pre-line"
        style={{ fontSize: "clamp(28px, 5vw, 56px)" }}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="text-lg text-fg-inverse-muted max-w-[700px] font-body">
          {subtitle}
        </p>
      )}
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}
