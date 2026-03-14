"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getProductBySlug, getProductImages } from "@/lib/products";
import { useCart } from "@/lib/cart";

function ChevronLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const images = getProductImages(product);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const goToPrev = () => {
    setActiveImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <nav className="mb-8">
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 transition hover:text-coral"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
          Назад до каталогу
        </Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Image gallery */}
        <div className="space-y-4">
          {/* Main image */}
          <div className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-wheat/30 shadow-2xl shadow-charcoal/10">
            <Image
              src={images[activeImage]}
              alt={`${product.nameUk} — фото ${activeImage + 1}`}
              width={800}
              height={1000}
              className="h-full w-full object-cover transition-all duration-500"
              priority
            />

            <div className="absolute left-4 top-4 flex flex-col gap-2">
              {product.inStock ? (
                <span className="badge bg-forest/90 text-white backdrop-blur-sm">
                  В наявності
                </span>
              ) : (
                <span className="badge bg-ink/70 text-white backdrop-blur-sm">
                  Немає в наявності
                </span>
              )}
            </div>

            {/* Navigation arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={goToPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-charcoal shadow-lg backdrop-blur-sm transition-all hover:bg-white hover:scale-110 opacity-0 group-hover:opacity-100"
                  aria-label="Попереднє фото"
                >
                  <ChevronLeft />
                </button>
                <button
                  onClick={goToNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-charcoal shadow-lg backdrop-blur-sm transition-all hover:bg-white hover:scale-110 opacity-0 group-hover:opacity-100"
                  aria-label="Наступне фото"
                >
                  <ChevronRight />
                </button>
              </>
            )}

            {/* Dots indicator */}
            {images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === activeImage
                        ? "w-6 bg-white"
                        : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                    aria-label={`Фото ${i + 1}`}
                  />
                ))}
              </div>
            )}

            {/* Image counter */}
            {images.length > 1 && (
              <div className="absolute right-4 top-4 rounded-full bg-charcoal/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                {activeImage + 1} / {images.length}
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-3">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative aspect-[3/4] w-20 flex-shrink-0 overflow-hidden rounded-xl transition-all duration-200 sm:w-24 ${
                    i === activeImage
                      ? "ring-2 ring-coral ring-offset-2 shadow-lg"
                      : "opacity-60 hover:opacity-100 ring-1 ring-wheat"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.nameUk} — мініатюра ${i + 1}`}
                    width={200}
                    height={250}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div className="flex flex-col">
          <p className="text-sm font-semibold uppercase tracking-wider text-coral">
            {product.region ?? product.category}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-charcoal sm:text-4xl lg:text-5xl">
            {product.nameUk}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            {product.descriptionUk}
          </p>

          {product.material && (
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-wheat/50 px-4 py-2 text-sm">
              <span className="text-ink/60">Матеріал:</span>
              <span className="font-semibold text-charcoal">{product.material}</span>
            </div>
          )}

          <div className="mt-8">
            <p className="text-sm font-semibold text-charcoal">Оберіть розмір</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-xl border-2 px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                    selectedSize === size
                      ? "border-coral bg-coral text-white shadow-md shadow-coral/20"
                      : "border-wheat bg-white text-ink hover:border-coral/40 hover:bg-coral/5"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && (
              <p className="mt-2 text-xs text-ink/50">Оберіть розмір для додавання в кошик</p>
            )}
          </div>

          <div className="mt-8 flex items-end gap-4">
            <div>
              <p className="text-sm text-ink/50">Ціна</p>
              <p className="font-display text-4xl font-bold text-charcoal">
                {product.price.toLocaleString("uk-UA")} <span className="text-2xl">₴</span>
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`flex-1 sm:flex-none ${
                added
                  ? "btn-primary bg-forest hover:bg-forest/90"
                  : "btn-primary"
              } px-8 py-4 text-base disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {added ? "✓ Додано в кошик!" : "Додати в кошик"}
            </button>
            <Link
              href="/checkout"
              onClick={(e) => {
                if (!selectedSize) {
                  e.preventDefault();
                  return;
                }
                addItem(product, selectedSize);
              }}
              className={`btn-secondary px-8 py-4 text-base ${
                !selectedSize ? "pointer-events-none opacity-40" : ""
              }`}
            >
              Купити зараз
            </Link>
          </div>

          <div className="mt-10 space-y-3 border-t border-wheat/60 pt-8">
            <div className="flex items-center gap-3 text-sm text-ink/60">
              <span className="text-lg">📦</span>
              <span>Доставка Новою Поштою: відділення, поштомат або кур&apos;єр</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-ink/60">
              <span className="text-lg">💳</span>
              <span>Оплата карткою, при отриманні або передоплата</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-ink/60">
              <span className="text-lg">↩️</span>
              <span>14 днів на повернення</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
