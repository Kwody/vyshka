"use client";

import { useState, useMemo } from "react";
import { getAllProducts } from "@/lib/products";
import { ProductGrid } from "@/components/ProductGrid";
import type { Product } from "@/types/product";

const allProducts = getAllProducts();

const categories = [
  { key: "all", label: "Усі" },
  { key: "woman", label: "Жіночі" },
  { key: "man", label: "Чоловічі" },
  { key: "child", label: "Дитячі" },
  { key: "unisex", label: "Унісекс" },
] as const;

const allSizes = Array.from(
  new Set(allProducts.flatMap((p) => p.sizes))
);

const allMaterials = Array.from(
  new Set(allProducts.map((p) => p.material).filter(Boolean))
) as string[];

const priceRanges = [
  { key: "all", label: "Будь-яка", min: 0, max: Infinity },
  { key: "0-1000", label: "до 1 000 ₴", min: 0, max: 1000 },
  { key: "1000-2000", label: "1 000 — 2 000 ₴", min: 1000, max: 2000 },
  { key: "2000-3000", label: "2 000 — 3 000 ₴", min: 2000, max: 3000 },
  { key: "3000+", label: "від 3 000 ₴", min: 3000, max: Infinity },
] as const;

function FilterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18" /><path d="m6 6 12 12" />
    </svg>
  );
}

type SortOption = "default" | "price-asc" | "price-desc" | "name";

export default function CatalogPage() {
  const [category, setCategory] = useState("all");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState("all");
  const [material, setMaterial] = useState("all");
  const [sort, setSort] = useState<SortOption>("default");
  const [showFilters, setShowFilters] = useState(false);

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const clearFilters = () => {
    setCategory("all");
    setSelectedSizes([]);
    setPriceRange("all");
    setMaterial("all");
    setSort("default");
  };

  const activeFilterCount = [
    category !== "all",
    selectedSizes.length > 0,
    priceRange !== "all",
    material !== "all",
  ].filter(Boolean).length;

  const filtered = useMemo(() => {
    let result = [...allProducts];

    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s))
      );
    }

    if (priceRange !== "all") {
      const range = priceRanges.find((r) => r.key === priceRange);
      if (range) {
        result = result.filter(
          (p) => p.price >= range.min && p.price <= range.max
        );
      }
    }

    if (material !== "all") {
      result = result.filter((p) => p.material === material);
    }

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.nameUk.localeCompare(b.nameUk, "uk"));
        break;
    }

    return result;
  }, [category, selectedSizes, priceRange, material, sort]);

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-ink/50">Категорія</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                category === c.key
                  ? "bg-charcoal text-linen shadow-md"
                  : "bg-wheat/40 text-ink/70 hover:bg-wheat hover:text-charcoal"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-ink/50">Розмір</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`rounded-lg border-2 px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                selectedSizes.includes(size)
                  ? "border-coral bg-coral/10 text-coral"
                  : "border-wheat bg-white text-ink/60 hover:border-coral/40"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-ink/50">Ціна</h3>
        <div className="mt-3 space-y-1.5">
          {priceRanges.map((range) => (
            <button
              key={range.key}
              onClick={() => setPriceRange(range.key)}
              className={`block w-full rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                priceRange === range.key
                  ? "bg-charcoal text-linen shadow-md"
                  : "text-ink/70 hover:bg-wheat/60"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Material */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-ink/50">Матеріал</h3>
        <div className="mt-3 space-y-1.5">
          <button
            onClick={() => setMaterial("all")}
            className={`block w-full rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
              material === "all"
                ? "bg-charcoal text-linen shadow-md"
                : "text-ink/70 hover:bg-wheat/60"
            }`}
          >
            Усі
          </button>
          {allMaterials.map((mat) => (
            <button
              key={mat}
              onClick={() => setMaterial(mat)}
              className={`block w-full rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                material === mat
                  ? "bg-charcoal text-linen shadow-md"
                  : "text-ink/70 hover:bg-wheat/60"
              }`}
            >
              {mat}
            </button>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className="w-full rounded-xl border-2 border-coral/30 px-4 py-3 text-sm font-semibold text-coral transition hover:bg-coral/5"
        >
          Скинути фільтри ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">
            Каталог
          </h1>
          <p className="mt-1 text-ink/60">
            {filtered.length} {filtered.length === 1 ? "товар" : filtered.length < 5 ? "товари" : "товарів"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="rounded-xl border border-wheat bg-white px-4 py-2.5 text-sm font-medium text-ink/70 transition focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
          >
            <option value="default">За замовчуванням</option>
            <option value="price-asc">Ціна: дешевше</option>
            <option value="price-desc">Ціна: дорожче</option>
            <option value="name">За назвою</option>
          </select>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="relative flex items-center gap-2 rounded-xl border border-wheat bg-white px-4 py-2.5 text-sm font-medium text-ink/70 transition hover:bg-wheat/40 lg:hidden"
          >
            <FilterIcon />
            Фільтри
            {activeFilterCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-coral text-xs font-bold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Active filter tags */}
      {activeFilterCount > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm text-ink/50">Фільтри:</span>
          {category !== "all" && (
            <button
              onClick={() => setCategory("all")}
              className="inline-flex items-center gap-1.5 rounded-full bg-coral/10 px-3 py-1 text-xs font-semibold text-coral transition hover:bg-coral/20"
            >
              {categories.find((c) => c.key === category)?.label}
              <CloseIcon />
            </button>
          )}
          {selectedSizes.map((s) => (
            <button
              key={s}
              onClick={() => toggleSize(s)}
              className="inline-flex items-center gap-1.5 rounded-full bg-coral/10 px-3 py-1 text-xs font-semibold text-coral transition hover:bg-coral/20"
            >
              {s}
              <CloseIcon />
            </button>
          ))}
          {priceRange !== "all" && (
            <button
              onClick={() => setPriceRange("all")}
              className="inline-flex items-center gap-1.5 rounded-full bg-coral/10 px-3 py-1 text-xs font-semibold text-coral transition hover:bg-coral/20"
            >
              {priceRanges.find((r) => r.key === priceRange)?.label}
              <CloseIcon />
            </button>
          )}
          {material !== "all" && (
            <button
              onClick={() => setMaterial("all")}
              className="inline-flex items-center gap-1.5 rounded-full bg-coral/10 px-3 py-1 text-xs font-semibold text-coral transition hover:bg-coral/20"
            >
              {material}
              <CloseIcon />
            </button>
          )}
          <button
            onClick={clearFilters}
            className="text-xs font-medium text-ink/50 underline transition hover:text-coral"
          >
            Скинути все
          </button>
        </div>
      )}

      {/* Content */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 card p-5">
            <div className="mb-4 flex items-center gap-2">
              <FilterIcon />
              <h2 className="font-display font-bold text-charcoal">Фільтри</h2>
            </div>
            <FilterPanel />
          </div>
        </aside>

        {/* Mobile filters drawer */}
        {showFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm" onClick={() => setShowFilters(false)} />
            <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] animate-slide-up overflow-y-auto rounded-t-3xl bg-linen p-6 shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-charcoal">Фільтри</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="rounded-lg p-2 text-ink/60 transition hover:bg-wheat/60"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
              <FilterPanel />
              <button
                onClick={() => setShowFilters(false)}
                className="btn-primary mt-6 w-full py-4 text-base"
              >
                Показати {filtered.length} товарів
              </button>
            </div>
          </div>
        )}

        {/* Products grid */}
        <div>
          {filtered.length > 0 ? (
            <ProductGrid products={filtered} />
          ) : (
            <div className="flex flex-col items-center py-20 text-center">
              <span className="text-6xl">🔍</span>
              <p className="mt-4 font-display text-xl font-bold text-charcoal">
                Нічого не знайдено
              </p>
              <p className="mt-2 text-ink/60">
                Спробуйте змінити або скинути фільтри
              </p>
              <button onClick={clearFilters} className="btn-secondary mt-6">
                Скинути фільтри
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
