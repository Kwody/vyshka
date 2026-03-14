import Link from "next/link";

export function Footer() {
  return (
    <footer id="contacts" className="relative z-10 mt-auto border-t border-wheat/60 bg-charcoal text-linen">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="font-display text-2xl font-bold">
              VYSHKA
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-linen/60">
              Сучасні українські вишиванки ручної роботи. Якість, традиції та стиль.
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-linen/40">
              Каталог
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/?cat=woman" className="text-linen/70 transition hover:text-coral">
                  Жіночі вишиванки
                </Link>
              </li>
              <li>
                <Link href="/?cat=man" className="text-linen/70 transition hover:text-coral">
                  Чоловічі вишиванки
                </Link>
              </li>
              <li>
                <Link href="/?cat=child" className="text-linen/70 transition hover:text-coral">
                  Дитячі вишиванки
                </Link>
              </li>
              <li>
                <Link href="/?cat=unisex" className="text-linen/70 transition hover:text-coral">
                  Унісекс
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-linen/40">
              Інформація
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/#about" className="text-linen/70 transition hover:text-coral">
                  Про нас
                </Link>
              </li>
              <li>
                <span className="text-linen/70">Доставка та оплата</span>
              </li>
              <li>
                <span className="text-linen/70">Обмін та повернення</span>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-linen/40">
              Контакти
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2 text-linen/70">
                <span>📧</span> hello@vyshka.store
              </li>
              <li className="flex items-center gap-2 text-linen/70">
                <span>📞</span> +380 XX XXX XX XX
              </li>
              <li className="flex items-center gap-2 text-linen/70">
                <span>📍</span> Україна
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-linen/10 pt-8 sm:flex-row">
          <p className="text-sm text-linen/40">
            © {new Date().getFullYear()} Vyshka. Всі права захищені.
          </p>
          <div className="flex items-center gap-2 text-sm text-linen/40">
            <span>💛</span> Зроблено в Україні
          </div>
        </div>
      </div>
    </footer>
  );
}
