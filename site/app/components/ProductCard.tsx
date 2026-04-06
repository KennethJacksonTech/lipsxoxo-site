import type { Product } from "@/app/data/products";
import { categoryPlaceholderColors, type Category } from "@/app/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const bgColor =
    categoryPlaceholderColors[product.category as Category] || "bg-surface-secondary";

  return (
    <div className="flex flex-col">
      <div
        className={`w-full h-[200px] rounded-lg ${bgColor}`}
        aria-label={`${product.name} placeholder`}
      />
      <h3 className="font-heading text-base font-semibold text-fg-primary mt-3">
        {product.name}
      </h3>
      <p className="text-xs text-fg-secondary font-body mt-1">{product.size}</p>
      <p className="text-lg font-bold text-accent-kiss font-body mt-1">
        {product.price}
      </p>
    </div>
  );
}
