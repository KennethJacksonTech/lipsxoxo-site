import Link from "next/link";

type Variant = "primary" | "secondary" | "outline" | "small";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-accent-kiss text-white rounded-sm px-10 py-4 text-sm font-semibold hover:opacity-90 transition-opacity",
  secondary:
    "border-2 border-fg-primary text-fg-primary rounded-sm px-10 py-4 text-sm font-semibold hover:bg-fg-primary hover:text-fg-inverse transition-colors",
  outline:
    "border-2 border-accent-primary text-accent-primary rounded-sm px-10 py-4 text-sm font-semibold hover:bg-accent-primary hover:text-white transition-colors",
  small:
    "bg-surface-inverse text-white rounded-sm px-4 py-2 text-xs font-semibold hover:opacity-90 transition-opacity",
};

export default function Button({
  variant = "primary",
  href,
  children,
  type,
}: {
  variant?: Variant;
  href?: string;
  children: React.ReactNode;
  type?: "button" | "submit";
}) {
  const className = `inline-block text-center ${variantStyles[variant]}`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type || "button"} className={className}>
      {children}
    </button>
  );
}
