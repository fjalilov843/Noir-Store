/* КОНТЕКСТ ПРОЕКТА

1. В начале проекта я присылаю глобальные стили (переменные, токены, шрифты, утилиты, контейнер).
   — Ты обязан учитывать их во всех компонентах.
   — Не выдумывай цвета/размеры вне моей системы.
   — Если видишь, что у контейнера (например, .noir-container) уже есть padding/width — НЕ дублируй его в компоненте.
2. Я присылаю скриншот того, как должно выглядеть. Ты делаешь 1-в-1 по скрину, с учётом моих токенов(по возможности)
3. Я присылаю скелет компонента. Ты его «одеваешь», но НЕ меняешь структуру JSX, теги и мои text-* размеры. Но добавляешь адаптив стили для размеров текста через clamp

ПРАВИЛА РАБОТЫ

1. Не меняй структуру JSX и теги без необходимости.
2. Не меняй мои text-* размеры (text-base, text-xl, text-display-xl, text-8xl и т.д.) — они из моей дизайн-системы.
3. Не удаляй мои классы, если они корректны.
4. Добавляй только:
   - адаптив (mobile-first: базово мобилка, потом sm/md/lg);
   - отступы, gap, выравнивание;
   - цвета из моих токенов (bg-_, text-_, border-*);
   - hover/focus/transition (ease-smooth);
   - overflow/переносы, если ломается на узком экране.
5. Если видишь конфликт классов (например, text-display-xl + text-8xl) — не угадывай, а напиши об этом отдельно и предложи вариант с моими же токенами.
6. Не добавляй новых цветов/размеров вне моей системы без пояснения.
7. В конце кратко перечисли: что добавил, что оставил без изменений, какие конфликты нашёл.

АДАПТИВ И РАЗМЕРЫ

1. Для адаптивных размеров (шрифты, отступы, gap, width) используй clamp(), а не только sm/md/lg.
   Пример: text-[clamp(40px,6vw,64px)] или style={{ fontSize: 'clamp(...)' }}, если токен не покрывает диапазон.
   — Сначала пробуй обойтись моими токенами и брейкпоинтами.
   — clamp используй, когда нужен плавный переход между мобилкой и десктопом.
2. Если я сам говорю, как сделать адаптив (например, «на мобилке колонка, на lg — в ряд») — следуй моим указаниям буквально.
3. Не ломай сетку: проверяй, что на 320px нет горизонтального скролла и обрезанного текста.
4. Если используешь clamp для шрифта — не дублируй его с text-* токеном, который конфликтует.

ФОРМАТ ОТВЕТА

1. Готовый JSX/TSX.
2. Краткий список: что добавил / что не тронул / конфликты (если есть).
3. Если использовал значения вне системы — перечисли их и объясни, почему.

Мой скелет:


import { Link } from "react-router-dom";
import Eyebrow from "../components/ui/Eyebrow";

const Checkout = () => {
  return (
    <div className="noir-container flex flex-col gap-10 py-16 sm:gap-12 sm:py-20 lg:gap-16 lg:py-24">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <Eyebrow>CHECKOUT</Eyebrow>
          <h2
            className="font-heading leading-heading tracking-heading mt-2 text-8xl font-bold text-white sm:mt-3"
            style={{ fontSize: "clamp(48px, 7vw, 60px)" }}
          >
            Checkout<span className="text-lime">.</span>
          </h2>
        </div>
        <Link
          to="/cart"
          className="text-muted ease-smooth hover:text-lime focus-visible:text-lime text-lg transition-colors duration-200 focus-visible:outline-none"
        >
          Back to bag
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_420px] lg:gap-16">
        {/* LEFT — форма */}
        <div className="flex flex-col gap-10">
          {/* Contact */}
          <section className="flex flex-col gap-6">
            <Eyebrow>01 — CONTACT</Eyebrow>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full name" placeholder="John Doe" />
              <Field
                label="Email"
                type="email"
                placeholder="john@example.com"
              />
              <Field
                label="Phone"
                type="tel"
                placeholder="+1 555 000 0000"
                className="sm:col-span-2"
              />
            </div>
          </section>

          {/* Shipping */}
          <section className="flex flex-col gap-6">
            <Eyebrow>02 — SHIPPING</Eyebrow>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Address"
                placeholder="123 Main St"
                className="sm:col-span-2"
              />
              <Field label="City" placeholder="New York" />
              <Field label="ZIP" placeholder="10001" />
              <Field
                label="Country"
                placeholder="United States"
                className="sm:col-span-2"
              />
            </div>
          </section>

          {/* Payment */}
          <section className="flex flex-col gap-6">
            <Eyebrow>03 — PAYMENT</Eyebrow>
            <div className="flex flex-col gap-4">
              <label className="border-border ease-smooth hover:border-border-hover has-[:checked]:border-lime flex cursor-pointer items-start gap-3 border p-4 transition-colors duration-200">
                <input
                  type="radio"
                  name="payment"
                  defaultChecked
                  className="accent-lime mt-1"
                />
                <span className="flex flex-col gap-1">
                  <span className="text-lg text-white">Card</span>
                  <span className="text-muted text-base">
                    Visa, Mastercard, Amex
                  </span>
                </span>
              </label>
              <label className="border-border ease-smooth hover:border-border-hover has-[:checked]:border-lime flex cursor-pointer items-start gap-3 border p-4 transition-colors duration-200">
                <input
                  type="radio"
                  name="payment"
                  className="accent-lime mt-1"
                />
                <span className="flex flex-col gap-1">
                  <span className="text-lg text-white">Cash on delivery</span>
                  <span className="text-muted text-base">
                    Pay when the order arrives
                  </span>
                </span>
              </label>
            </div>
          </section>
        </div>

        {/* RIGHT — Order Summary */}
        <aside className="border-line bg-panel flex h-fit flex-col gap-6 border p-6 sm:p-8 lg:sticky lg:top-24">
          <Eyebrow>ORDER SUMMARY</Eyebrow>

          <div className="border-line flex flex-col gap-4 border-b pb-6">
            {/* сюда рендерятся items, пример строки: */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 flex-col gap-1">
                <span className="truncate text-lg text-white">
                  Arc Desk Lamp
                </span>
                <span className="text-muted text-base">× 6</span>
              </div>
              <span className="shrink-0 text-lg text-white">$1074.00</span>
            </div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex min-w-0 flex-col gap-1">
                <span className="truncate text-lg text-white">
                  Studio Headphones
                </span>
                <span className="text-muted text-base">× 4</span>
              </div>
              <span className="shrink-0 text-lg text-white">$1156.00</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted text-lg">Subtotal</span>
              <span className="text-lg text-white">$2230.00</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted text-lg">Shipping</span>
              <span className="text-muted-light text-lg">Free</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted text-lg">Taxes</span>
              <span className="text-muted-light text-lg">Included</span>
            </div>
          </div>

          <div className="border-line flex items-end justify-between gap-4 border-t pt-6">
            <span className="text-xl text-white">Total</span>
            <span className="font-heading tracking-heading text-3xl font-bold text-white">
              $2230.00
            </span>
          </div>

          <button
            type="button"
            className="bg-lime text-lime-dark ease-smooth hover:bg-lime-hover focus-visible:ring-lime focus-visible:ring-offset-panel flex w-full items-center justify-center gap-2 px-6 py-4 text-base font-medium transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Place order
            <span aria-hidden="true">→</span>
          </button>

          <p className="text-muted-dark text-base">
            By placing an order you agree to our Terms and Privacy Policy.
          </p>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;

type FieldProps = {
  label: string;
  placeholder?: string;
  type?: string;
  className?: string;
};

const Field = ({
  label,
  placeholder,
  type = "text",
  className = "",
}: FieldProps) => (
  <label className={`flex flex-col gap-2 ${className}`}>
    <span className="tracking-label text-muted text-sm uppercase">{label}</span>
    <input
      type={type}
      placeholder={placeholder}
      className="border-border bg-surface placeholder:text-muted-dark ease-smooth hover:border-border-hover focus:border-lime w-full border px-4 py-3 text-lg text-white transition-colors duration-200 focus:outline-none"
    />
  </label>
);
