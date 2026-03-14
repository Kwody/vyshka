# Вишиванка — магазин українських вишиванок

Сучасний сайт на Next.js з каталогом вишиванок та інтеграцією з Новою Поштою.

## Стек

- **Next.js 14** (App Router), TypeScript, Tailwind CSS
- Дані товарів: зараз у `src/data/products.json` (потім можна підключити БД)
- Доставка: блок «Відстежити посилку» + заготовка API Нової Пошти в `src/lib/nova-poshta.ts`

## Запуск

```bash
npm install
npm run dev
```

Відкрити [http://localhost:3000](http://localhost:3000).

## Структура

- `src/app` — сторінки (головна, товар)
- `src/components` — Header, Footer, ProductCard, ProductGrid, DeliverySection, NovaPoshtaInfo
- `src/data/products.json` — товари (фото, ціна, розміри, категорія, регіон, матеріал)
- `src/lib/products.ts` — читання товарів; `getProductImageUrl()` поки віддає placeholder (picsum). Після додавання фото в `public/products/` можна змінити на реальні шляхи в JSON.
- `src/lib/nova-poshta.ts` — структура для майбутнього API Нової Пошти (склади, розрахунок вартості, створення накладної)

## Додати реальні фото

1. Покласти зображення в `public/products/` (наприклад `poltava.jpg`, `chervona.jpg`).
2. У `src/data/products.json` поле `image` вже містить шляхи на кшталт `/products/poltava.jpg`.
3. У `src/lib/products.ts` змінити `getProductImageUrl(product)` щоб повертати `product.image` (або перевіряти наявність файлу і тоді віддавати його, інакше — placeholder).

## Нова Пошта API

Документація: [api-portal.novapost.com](https://api-portal.novapost.com).  
Ключ API додати в `.env` (наприклад `NOVA_POSHTA_API_KEY`) і реалізувати виклики в `src/lib/nova-poshta.ts` (склади, вартість доставки, створення відправлення).
