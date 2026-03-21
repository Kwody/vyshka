import Link from "next/link";
import { getAllProducts } from "@/lib/products";
import { ProductGrid } from "@/components/ProductGrid";

export const revalidate = 0;

export default async function HomePage() {
  const allProducts = await getAllProducts();
  const popularProducts = allProducts.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-charcoal text-linen">
        <div className="absolute inset-0 bg-gradient-to-br from-coral/20 via-charcoal to-charcoal/95" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(196, 30, 58, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(184, 134, 11, 0.2) 0%, transparent 40%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-linen/90 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-coral animate-pulse" />
              Нова колекція 2026
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Українські
              <br />
              <span className="text-coral">вишиванки</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-linen/70 sm:text-xl">
              Автентичні вишиванки ручної роботи з натуральних тканин. Традиції,
              переосмислені для сучасного стилю.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/catalog"
                className="btn-primary text-base px-8 py-4"
              >
                Переглянути каталог
              </Link>
              <a
                href="#features"
                className="btn-ghost text-linen/80 hover:text-linen hover:bg-white/10 text-base px-8 py-4"
              >
                Дізнатися більше
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-wheat/30 via-linen to-linen" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-sm font-bold text-coral">
              Чому ми
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-charcoal sm:text-4xl">
              Чому обирають нас
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Card 1 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-charcoal/5 hover:-translate-y-1">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-coral/10 to-transparent transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-coral to-coral/80 text-white shadow-lg shadow-coral/20">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-charcoal">
                  Ручна робота
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  Кожна вишиванка — унікальна, вишита вручну досвідченими
                  майстринями з різних регіонів України
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-charcoal/5 hover:-translate-y-1">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-forest/10 to-transparent transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-forest to-forest/80 text-white shadow-lg shadow-forest/20">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 8c.7 0 1.4.1 2 .4M3 18.4C5.2 16 8.4 14.5 12 14.5c1 0 1.9.1 2.8.3" />
                    <path d="M11.4 2a10 10 0 0 0-6.7 16.1" />
                    <path d="M15.7 4.3a10 10 0 0 1 4.6 13.8" />
                    <path d="M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                    <path d="M12 22c-4.2 0-7.8-2.8-9-6.8" />
                    <circle cx="19" cy="12" r="3" />
                  </svg>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-charcoal">
                  Натуральні тканини
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  Тільки якісні матеріали — льон, бавовна, вовна. Приємні до
                  тіла та довговічні
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-charcoal/5 hover:-translate-y-1">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-gold/10 to-transparent transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold/80 text-white shadow-lg shadow-gold/20">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                  </svg>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-charcoal">
                  Швидка доставка
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  Відправляємо Новою Поштою по всій Україні — відділення,
                  поштомат або кур&apos;єр за 1-2 дні
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-charcoal/5 hover:-translate-y-1">
              <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-charcoal/10 to-transparent transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-charcoal to-charcoal/80 text-white shadow-lg shadow-charcoal/20">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" />
                  </svg>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-charcoal">
                  Зручна оплата
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  Оплата карткою онлайн, при отриманні або передоплатою — як вам
                  зручно
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular products preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-sm font-bold text-coral">
              Хіти
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-charcoal sm:text-4xl">
              Популярні моделі
            </h2>
          </div>
          <Link
            href="/catalog"
            className="hidden items-center gap-2 font-display text-sm font-bold text-coral transition hover:gap-3 sm:flex"
          >
            Дивитися все
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="mt-10">
          <ProductGrid products={popularProducts} />
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link href="/catalog" className="btn-secondary">
            Дивитися весь каталог
          </Link>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-wheat/60 bg-charcoal text-linen">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-coral">
                Наша історія
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                Про <span className="text-coral">нас</span>
              </h2>
              <p className="mt-6 text-linen/70 leading-relaxed">
                Ми — невеликий український бренд, що поєднує вікові традиції
                вишивки з сучасним дизайном. Кожна наша вишиванка створена з
                любов&apos;ю та повагою до культурної спадщини.
              </p>
              <p className="mt-4 text-linen/70 leading-relaxed">
                Працюємо тільки з натуральними тканинами та співпрацюємо з
                майстринями з різних регіонів України — від Полтавщини до
                Карпат.
              </p>
              <Link
                href="/catalog"
                className="btn-primary mt-8 inline-flex"
              >
                Перейти до каталогу
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="group rounded-2xl bg-white/5 p-6 backdrop-blur-sm transition-all hover:bg-white/10">
                <p className="font-display text-4xl font-bold text-coral">500+</p>
                <p className="mt-2 text-sm text-linen/60">задоволених клієнтів</p>
              </div>
              <div className="group rounded-2xl bg-white/5 p-6 backdrop-blur-sm transition-all hover:bg-white/10">
                <p className="font-display text-4xl font-bold text-coral">6</p>
                <p className="mt-2 text-sm text-linen/60">регіонів України</p>
              </div>
              <div className="group rounded-2xl bg-white/5 p-6 backdrop-blur-sm transition-all hover:bg-white/10">
                <p className="font-display text-4xl font-bold text-coral">100%</p>
                <p className="mt-2 text-sm text-linen/60">натуральні тканини</p>
              </div>
              <div className="group rounded-2xl bg-white/5 p-6 backdrop-blur-sm transition-all hover:bg-white/10">
                <p className="font-display text-4xl font-bold text-coral">1-2</p>
                <p className="mt-2 text-sm text-linen/60">дні доставка</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
