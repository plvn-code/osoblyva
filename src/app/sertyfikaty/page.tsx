import type { Metadata } from "next";
import { CertPicker } from "@/components/CertPicker";

export const metadata: Metadata = { title: "Подарункові сертифікати", description: "Подарунковий сертифікат OSOBLYVA номіналом 1 000, 2 000, 3 000, 5 000, 10 000 або 15 000 ₴ — на процедури та косметику студії. Самовивіз у Дніпрі або Нова Пошта." };

export default function Page() {
  return (
    <>
      <header className="phead wrap wrap--narrow">
        <span className="eyebrow">Даруйте стан</span>
        <h1 className="h-xl">Подарункові сертифікати</h1>
        <p className="script" style={{ marginTop: 10 }}>час для себе — найкращий подарунок</p>
      </header>
      <section className="sec cert-band">
        <div className="wrap"><CertPicker /></div>
      </section>
      <section className="sec">
        <div className="wrap info3">
          <div><h3>Як отримати</h3><p>Заберіть фірмовий сертифікат у студії або отримайте Новою Поштою. Можемо підготувати його до певної дати.</p></div>
          <div><h3>Як використати</h3><p>Запишіться онлайн або за телефоном і повідомте унікальний код сертифіката адміністратору. Діє на послуги та товари студії в межах номіналу за актуальними цінами.</p></div>
          <div><h3>Термін дії</h3><p>6 місяців з моменту придбання. Після використання сертифікат анулюється.</p></div>
        </div>
      </section>
      <section className="sec rules">
        <div className="wrap rules__in">
          <span className="eyebrow">Умови</span>
          <h2 className="h-lg" style={{ marginTop: 14 }}>Правила сертифіката</h2>
          <ul>
            <li>Доступний у номіналах 1 000, 2 000, 3 000, 5 000, 10 000 та 15 000 ₴ і дає змогу скористатися послугами або придбати товари студії в межах номіналу за актуальними цінами.</li>
            <li>Кожен сертифікат має унікальний код, не є іменним і може бути переданий іншій особі.</li>
            <li>Сертифікат не передбачає грошового відшкодування, обміну, повернення або відновлення у разі втрати.</li>
            <li>Термін дії — 6 місяців з моменту придбання.</li>
            <li>Після використання сертифікат анулюється.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
