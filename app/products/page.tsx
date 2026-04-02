"use client";

import { useState } from "react";
import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";
import ProductCard from "@/app/components/ProductCard";
import { products, categories } from "@/app/data/products";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Skincare");

  const filtered = products.filter((p) => p.category === activeCategory);

  return (
    <>
      <Navigation activePage="PRODUCTS" />

      {/* Hero */}
      <section
        className="w-full flex flex-col items-center justify-center text-center px-6"
        style={{
          minHeight: "200px",
          background: "linear-gradient(to bottom, var(--surface-inverse), var(--surface-inverse-light))",
        }}
      >
        <p className="text-xs font-medium tracking-[3px] text-accent-primary font-body mb-3">
          OUR PRODUCTS
        </p>
        <h1 className="font-heading text-4xl font-bold text-fg-inverse mb-2">
          The Complete SeneGence Collection
        </h1>
        <p className="text-base text-fg-inverse-muted font-body">
          {products.length} products across {categories.length} categories
        </p>
      </section>

      {/* Category Tabs */}
      <div className="w-full border-b border-border-subtle px-6 md:px-[60px] overflow-x-auto">
        <div className="flex gap-0 max-w-6xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? "bg-surface-inverse text-white"
                  : "text-fg-secondary hover:text-fg-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <section className="w-full px-6 md:px-[60px] py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {filtered.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
