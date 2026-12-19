import type { Metadata } from "next";
import { CertPicker } from "@/components/CertPicker";

export const metadata: Metadata = { title: "Подарункові сертифікати", description: "Сертифікат OSOBLYVA на суму від 1 000 до 15 000 ₴ або на процедуру. Самовивіз у Дніпрі або Нова Пошта." };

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
          <div><h3>Як використати</h3><p>Запишіться онлайн або за телефоном і повідомте номер сертифіката адміністратору. Діє на всі процедури та косметику студії.</p></div>
          <div><h3>Термін дії</h3><p>Термін дії вказується на сертифікаті. Якщо сума процедур більша — доплата на місці.</p></div>
        </div>
      </section>
    </>
  );
}
