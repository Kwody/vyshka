"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { getProductImages } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const images = getProductImages(product);
  const hasMultiple = images.length > 1;
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[Math.floor(product.sizes.length / 2)];
    addItem(product, defaultSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block"
    >
      <article className="card card-hover overflow-hidden">
        <div className="relative aspect-[3/4] overflow-hidden bg-wheat/30">
          {/* Primary image */}
          <Image
            src={images[0]}
            alt={product.nameUk}
            width={800}
            height={1000}
            className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${
              hasMultiple ? "group-hover:opacity-0 group-hover:scale-110" : "group-hover:scale-110"
            }`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Second image on hover */}
          {hasMultiple && (
            <Image
              src={images[1]}
              alt={`${product.nameUk} — фото 2`}
              width={800}
              height={1000}
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:opacity-100 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="absolute left-3 top-3 flex flex-col gap-2">
            {product.inStock ? (
              <span className="badge bg-forest/90 text-white backdrop-blur-sm">
                В наявності
              </span>
            ) : (
              <span className="badge bg-ink/70 text-white backdrop-blur-sm">
                Немає
              </span>
            )}
            {product.material && (
              <span className="badge bg-white/80 text-ink backdrop-blur-sm">
                {product.material}
              </span>
            )}
          </div>

          {/* Photo count badge */}
          {hasMultiple && (
            <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-charcoal/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                <circle cx="9" cy="9" r="2" />
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
              </svg>
              {images.length}
            </div>
          )}

          <button
            onClick={handleQuickAdd}
            className={`absolute bottom-3 right-3 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-lg backdrop-blur-sm transition-all duration-300 ${
              added
                ? "bg-forest text-white scale-95"
                : "bg-white/90 text-charcoal opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-coral hover:text-white"
            }`}
          >
            {added ? "✓ Додано" : "Додати в кошик"}
          </button>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-coral">
                {product.region ?? product.category}
              </p>
              <h2 className="mt-1 truncate font-display text-lg font-bold text-charcoal transition group-hover:text-coral">
                {product.nameUk}
              </h2>
            </div>
            <span className="shrink-0 font-display text-xl font-bold text-charcoal">
              {product.price.toLocaleString("uk-UA")}₴
            </span>
          </div>

          <p className="mt-2 text-sm text-ink/60 line-clamp-2">
            {product.descriptionUk}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.sizes.map((size) => (
              <span
                key={size}
                className="rounded-md bg-wheat/50 px-2 py-0.5 text-xs font-medium text-ink/70"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}
