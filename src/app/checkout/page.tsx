"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart";
import { getProductImageUrl } from "@/lib/products";

type DeliveryMethod = "np-branch" | "np-postomat" | "np-courier" | "ukrposhta" | "pickup";
type PaymentMethod = "card-online" | "cash-on-delivery" | "prepay";

interface CheckoutForm {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  delivery: DeliveryMethod;
  city: string;
  branch: string;
  address: string;
  payment: PaymentMethod;
  comment: string;
}

const deliveryOptions: { id: DeliveryMethod; label: string; description: string; icon: string; price: string }[] = [
  {
    id: "np-branch",
    label: "Нова Пошта — Відділення",
    description: "Доставка у відділення Нової Пошти. 1-2 дні по Україні.",
    icon: "🏢",
    price: "від 70 ₴",
  },
  {
    id: "np-postomat",
    label: "Нова Пошта — Поштомат",
    description: "Доставка у поштомат. Забирайте 24/7 без черги.",
    icon: "📮",
    price: "від 55 ₴",
  },
  {
    id: "np-courier",
    label: "Нова Пошта — Кур'єр",
    description: "Кур'єр доставить за адресою. Зручно та швидко.",
    icon: "🚚",
    price: "від 100 ₴",
  },
  {
    id: "ukrposhta",
    label: "Укрпошта",
    description: "Доставка Укрпоштою. 3-5 днів.",
    icon: "📬",
    price: "від 45 ₴",
  },
  {
    id: "pickup",
    label: "Самовивіз",
    description: "Забрати самостійно зі складу в Києві.",
    icon: "📍",
    price: "Безкоштовно",
  },
];

const paymentOptions: { id: PaymentMethod; label: string; description: string; icon: string }[] = [
  {
    id: "card-online",
    label: "Оплата карткою онлайн",
    description: "Visa, Mastercard — безпечна оплата через платіжний шлюз",
    icon: "💳",
  },
  {
    id: "cash-on-delivery",
    label: "Оплата при отриманні",
    description: "Накладений платіж — оплатите при отриманні на пошті",
    icon: "💰",
  },
  {
    id: "prepay",
    label: "Передоплата на рахунок",
    description: "Перекажіть на банківську картку — реквізити надішлемо в SMS",
    icon: "🏦",
  },
];

const initialForm: CheckoutForm = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  delivery: "np-branch",
  city: "",
  branch: "",
  address: "",
  payment: "cash-on-delivery",
  comment: "",
};

function MinusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14" /></svg>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
  );
}

export default function CheckoutPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart();
  const [form, setForm] = useState<CheckoutForm>(initialForm);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof CheckoutForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const needsBranch = form.delivery === "np-branch" || form.delivery === "np-postomat";
  const needsAddress = form.delivery === "np-courier" || form.delivery === "ukrposhta";
  const needsCity = form.delivery !== "pickup";

  const canProceedStep1 = items.length > 0;
  const canProceedStep2 =
    form.firstName.trim() &&
    form.lastName.trim() &&
    form.phone.trim() &&
    (needsCity ? form.city.trim() : true) &&
    (needsBranch ? form.branch.trim() : true) &&
    (needsAddress ? form.address.trim() : true);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="animate-scale-in">
          <span className="text-7xl">🎉</span>
          <h1 className="mt-6 font-display text-3xl font-bold text-charcoal sm:text-4xl">
            Замовлення оформлено!
          </h1>
          <p className="mt-4 text-lg text-ink/60">
            Дякуємо за покупку! Ми зв&apos;яжемось з вами найближчим часом для підтвердження.
          </p>
          <div className="mt-8 card p-6 text-left">
            <h3 className="font-display font-bold text-charcoal">Деталі замовлення:</h3>
            <div className="mt-4 space-y-2 text-sm text-ink/70">
              <p><span className="font-medium text-charcoal">Ім&apos;я:</span> {form.firstName} {form.lastName}</p>
              <p><span className="font-medium text-charcoal">Телефон:</span> {form.phone}</p>
              {form.email && <p><span className="font-medium text-charcoal">Email:</span> {form.email}</p>}
              <p><span className="font-medium text-charcoal">Доставка:</span> {deliveryOptions.find(d => d.id === form.delivery)?.label}</p>
              {needsCity && <p><span className="font-medium text-charcoal">Місто:</span> {form.city}</p>}
              {needsBranch && <p><span className="font-medium text-charcoal">Відділення/Поштомат:</span> {form.branch}</p>}
              {needsAddress && <p><span className="font-medium text-charcoal">Адреса:</span> {form.address}</p>}
              <p><span className="font-medium text-charcoal">Оплата:</span> {paymentOptions.find(p => p.id === form.payment)?.label}</p>
              <p className="pt-2 border-t border-wheat/60">
                <span className="font-medium text-charcoal">Сума:</span>{" "}
                <span className="font-display text-lg font-bold text-coral">{totalPrice.toLocaleString("uk-UA")} ₴</span>
              </p>
            </div>
          </div>
          <Link href="/" className="btn-primary mt-8 inline-flex px-8 py-4 text-base">
            Повернутися до каталогу
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0 && step === 1) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <span className="text-7xl">🛒</span>
        <h1 className="mt-6 font-display text-3xl font-bold text-charcoal">
          Кошик порожній
        </h1>
        <p className="mt-3 text-ink/60">
          Додайте товари з каталогу, щоб оформити замовлення
        </p>
        <Link href="/" className="btn-primary mt-8 inline-flex px-8 py-4 text-base">
          До каталогу
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-charcoal sm:text-4xl">
        Оформлення замовлення
      </h1>

      {/* Steps indicator */}
      <div className="mt-8 flex items-center gap-2 text-sm">
        {[
          { n: 1, label: "Кошик" },
          { n: 2, label: "Доставка та оплата" },
          { n: 3, label: "Підтвердження" },
        ].map((s, i) => (
          <div key={s.n} className="flex items-center gap-2">
            {i > 0 && <div className={`h-px w-8 sm:w-12 ${step >= s.n ? "bg-coral" : "bg-wheat"}`} />}
            <button
              onClick={() => { if (s.n < step) setStep(s.n as 1 | 2 | 3); }}
              className={`flex items-center gap-2 rounded-full px-4 py-2 font-semibold transition-all ${
                step === s.n
                  ? "bg-coral text-white shadow-md shadow-coral/20"
                  : step > s.n
                  ? "bg-forest/10 text-forest cursor-pointer hover:bg-forest/20"
                  : "bg-wheat/50 text-ink/40"
              }`}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs font-bold">
                {step > s.n ? "✓" : s.n}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          {/* Step 1 — Cart */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="font-display text-xl font-bold text-charcoal">
                Ваш кошик ({totalItems} {totalItems === 1 ? "товар" : totalItems < 5 ? "товари" : "товарів"})
              </h2>
              {items.map((item) => {
                const imgUrl = getProductImageUrl(item.product);
                return (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="card flex gap-4 p-4"
                  >
                    <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-wheat/30">
                      <Image
                        src={imgUrl}
                        alt={item.product.name_uk}
                        width={160}
                        height={192}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div>
                        <h3 className="font-display font-bold text-charcoal truncate">
                          {item.product.name_uk}
                        </h3>
                        <p className="text-sm text-ink/60">Розмір: {item.size}</p>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                            className="rounded-lg border border-wheat p-1.5 text-ink/60 transition hover:bg-wheat/60"
                          >
                            <MinusIcon />
                          </button>
                          <span className="w-8 text-center font-semibold text-charcoal">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                            className="rounded-lg border border-wheat p-1.5 text-ink/60 transition hover:bg-wheat/60"
                          >
                            <PlusIcon />
                          </button>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-display font-bold text-charcoal">
                            {(item.product.price * item.quantity).toLocaleString("uk-UA")} ₴
                          </span>
                          <button
                            onClick={() => removeItem(item.product.id, item.size)}
                            className="rounded-lg p-1.5 text-ink/40 transition hover:bg-coral/10 hover:text-coral"
                          >
                            <TrashIcon />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <button
                onClick={() => setStep(2)}
                disabled={!canProceedStep1}
                className="btn-primary w-full py-4 text-base disabled:opacity-40"
              >
                Далі — доставка та оплата
              </button>
            </div>
          )}

          {/* Step 2 — Delivery + Payment */}
          {step === 2 && (
            <div className="space-y-8 animate-fade-in">
              {/* Contact info */}
              <div>
                <h2 className="font-display text-xl font-bold text-charcoal">
                  Контактні дані
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink/70">Ім&apos;я *</label>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={(e) => updateField("firstName", e.target.value)}
                      placeholder="Тарас"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink/70">Прізвище *</label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(e) => updateField("lastName", e.target.value)}
                      placeholder="Шевченко"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink/70">Телефон *</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="+380 XX XXX XX XX"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink/70">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="email@example.com"
                      className="input-field"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery */}
              <div>
                <h2 className="font-display text-xl font-bold text-charcoal">
                  Спосіб доставки
                </h2>
                <div className="mt-4 space-y-3">
                  {deliveryOptions.map((option) => (
                    <label
                      key={option.id}
                      className={`radio-card ${
                        form.delivery === option.id ? "radio-card-active" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="delivery"
                        value={option.id}
                        checked={form.delivery === option.id}
                        onChange={() => updateField("delivery", option.id)}
                        className="sr-only"
                      />
                      <span className="text-2xl">{option.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-charcoal">{option.label}</span>
                          <span className="shrink-0 text-sm font-semibold text-coral">{option.price}</span>
                        </div>
                        <p className="mt-0.5 text-sm text-ink/60">{option.description}</p>
                      </div>
                      <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                        form.delivery === option.id ? "border-coral bg-coral" : "border-wheat"
                      }`}>
                        {form.delivery === option.id && (
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><path d="M20 6 9 17l-5-5" /></svg>
                        )}
                      </div>
                    </label>
                  ))}
                </div>

                {/* Delivery details */}
                {form.delivery !== "pickup" && (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 animate-slide-down">
                    {needsCity && (
                      <div className={needsAddress ? "" : "sm:col-span-1"}>
                        <label className="mb-1.5 block text-sm font-medium text-ink/70">Місто *</label>
                        <input
                          type="text"
                          value={form.city}
                          onChange={(e) => updateField("city", e.target.value)}
                          placeholder="Київ"
                          className="input-field"
                        />
                      </div>
                    )}
                    {needsBranch && (
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-ink/70">
                          {form.delivery === "np-postomat" ? "Поштомат *" : "Відділення *"}
                        </label>
                        <input
                          type="text"
                          value={form.branch}
                          onChange={(e) => updateField("branch", e.target.value)}
                          placeholder={form.delivery === "np-postomat" ? "Поштомат №5" : "Відділення №1"}
                          className="input-field"
                        />
                      </div>
                    )}
                    {needsAddress && (
                      <div className="sm:col-span-2">
                        <label className="mb-1.5 block text-sm font-medium text-ink/70">Адреса доставки *</label>
                        <input
                          type="text"
                          value={form.address}
                          onChange={(e) => updateField("address", e.target.value)}
                          placeholder="вул. Хрещатик, 1, кв. 10"
                          className="input-field"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Payment */}
              <div>
                <h2 className="font-display text-xl font-bold text-charcoal">
                  Спосіб оплати
                </h2>
                <div className="mt-4 space-y-3">
                  {paymentOptions.map((option) => (
                    <label
                      key={option.id}
                      className={`radio-card ${
                        form.payment === option.id ? "radio-card-active" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={option.id}
                        checked={form.payment === option.id}
                        onChange={() => updateField("payment", option.id)}
                        className="sr-only"
                      />
                      <span className="text-2xl">{option.icon}</span>
                      <div className="flex-1 min-w-0">
                        <span className="font-semibold text-charcoal">{option.label}</span>
                        <p className="mt-0.5 text-sm text-ink/60">{option.description}</p>
                      </div>
                      <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                        form.payment === option.id ? "border-coral bg-coral" : "border-wheat"
                      }`}>
                        {form.payment === option.id && (
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><path d="M20 6 9 17l-5-5" /></svg>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Comment */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink/70">Коментар до замовлення</label>
                <textarea
                  value={form.comment}
                  onChange={(e) => updateField("comment", e.target.value)}
                  placeholder="Якщо є побажання..."
                  rows={3}
                  className="input-field resize-none"
                />
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-ghost">
                  ← Назад
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!canProceedStep2}
                  className="btn-primary flex-1 py-4 text-base disabled:opacity-40"
                >
                  Далі — підтвердження
                </button>
              </div>
            </div>
          )}

          {/* Step 3 — Confirmation */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="font-display text-xl font-bold text-charcoal">
                Перевірте замовлення
              </h2>

              <div className="card p-5">
                <h3 className="font-display font-bold text-charcoal">Контактні дані</h3>
                <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  <p><span className="text-ink/50">Ім&apos;я:</span> {form.firstName} {form.lastName}</p>
                  <p><span className="text-ink/50">Телефон:</span> {form.phone}</p>
                  {form.email && <p><span className="text-ink/50">Email:</span> {form.email}</p>}
                </div>
              </div>

              <div className="card p-5">
                <h3 className="font-display font-bold text-charcoal">Доставка</h3>
                <div className="mt-3 space-y-1 text-sm">
                  <p className="font-medium">{deliveryOptions.find(d => d.id === form.delivery)?.label}</p>
                  {needsCity && <p><span className="text-ink/50">Місто:</span> {form.city}</p>}
                  {needsBranch && <p><span className="text-ink/50">{form.delivery === "np-postomat" ? "Поштомат" : "Відділення"}:</span> {form.branch}</p>}
                  {needsAddress && <p><span className="text-ink/50">Адреса:</span> {form.address}</p>}
                </div>
              </div>

              <div className="card p-5">
                <h3 className="font-display font-bold text-charcoal">Оплата</h3>
                <p className="mt-3 text-sm font-medium">{paymentOptions.find(p => p.id === form.payment)?.label}</p>
              </div>

              <div className="card p-5">
                <h3 className="font-display font-bold text-charcoal">Товари</h3>
                <div className="mt-3 space-y-3">
                  {items.map((item) => (
                    <div key={`${item.product.id}-${item.size}`} className="flex items-center justify-between gap-3 text-sm">
                      <div className="min-w-0">
                        <p className="font-medium text-charcoal truncate">{item.product.name_uk}</p>
                        <p className="text-ink/50">Розмір: {item.size} × {item.quantity}</p>
                      </div>
                      <span className="shrink-0 font-semibold text-charcoal">
                        {(item.product.price * item.quantity).toLocaleString("uk-UA")} ₴
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {form.comment && (
                <div className="card p-5">
                  <h3 className="font-display font-bold text-charcoal">Коментар</h3>
                  <p className="mt-2 text-sm text-ink/70">{form.comment}</p>
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="btn-ghost">
                  ← Назад
                </button>
                <button
                  onClick={handleSubmit}
                  className="btn-primary flex-1 py-4 text-base"
                >
                  Підтвердити замовлення — {totalPrice.toLocaleString("uk-UA")} ₴
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar — order summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-24 p-6">
            <h3 className="font-display text-lg font-bold text-charcoal">
              Ваше замовлення
            </h3>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.size}`} className="flex items-center gap-3">
                  <div className="h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-wheat/30">
                    <Image
                      src={getProductImageUrl(item.product)}
                      alt={item.product.name_uk}
                      width={80}
                      height={96}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-charcoal">
                      {item.product.name_uk}
                    </p>
                    <p className="text-xs text-ink/50">
                      {item.size} × {item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-charcoal">
                    {(item.product.price * item.quantity).toLocaleString("uk-UA")} ₴
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-2 border-t border-wheat/60 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-ink/60">Товари ({totalItems})</span>
                <span className="font-medium">{totalPrice.toLocaleString("uk-UA")} ₴</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-ink/60">Доставка</span>
                <span className="font-medium text-ink/60">
                  {deliveryOptions.find(d => d.id === form.delivery)?.price ?? "—"}
                </span>
              </div>
            </div>

            <div className="mt-4 flex justify-between border-t border-wheat/60 pt-4">
              <span className="font-display text-lg font-bold text-charcoal">Разом</span>
              <span className="font-display text-xl font-bold text-coral">
                {totalPrice.toLocaleString("uk-UA")} ₴
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
