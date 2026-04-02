import type { Collection } from "@/app/data/products";
import Button from "./Button";

export default function CollectionCard({
  collection,
}: {
  collection: Collection;
}) {
  return (
    <div className="border border-border-subtle rounded-lg p-6 flex flex-col">
      <div className="w-full h-[160px] rounded-lg bg-surface-secondary mb-4" />
      <h3 className="font-heading text-lg font-bold text-fg-primary">
        {collection.name}
      </h3>
      <p className="text-[13px] text-fg-secondary font-body leading-relaxed mt-2 flex-1">
        {collection.products}
      </p>
      <div className="flex items-center justify-between mt-4">
        <span className="text-[22px] font-bold text-accent-kiss font-body">
          {collection.price}
        </span>
        <Button variant="small" href="/contact">
          Ask Lee
        </Button>
      </div>
    </div>
  );
}
