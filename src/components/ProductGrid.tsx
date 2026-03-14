"use client";

import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, i) => (
        <div
          key={product.id}
          className="animate-slide-up"
          style={{ animationDelay: `${i * 80}ms`, animationFillMode: "backwards" }}
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
