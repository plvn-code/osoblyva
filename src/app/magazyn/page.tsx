import type { Metadata } from "next";
import { Shop } from "@/components/Shop";

export const metadata: Metadata = { title: "Магазин", description: "Професійна косметика для дому: Comfort Zone, La Sultane de Saba, Emi Jay, Bali Body. Самовивіз у Дніпрі або Нова Пошта." };

export default function Page() {
  return (
    <>
      <header className="phead wrap wrap--narrow">
        <span className="eyebrow">Магазин студії</span>
        <h1 className="h-xl">Домашній догляд</h1>
        <p className="lead">Засоби, з якими працюють наші майстри. Підкажемо, що обрати після процедури, щоб закріпити результат удома.</p>
      </header>
      <div className="wrap">
        <Shop />
        <section id="dostavka" className="info3 sec" style={{ marginTop: 40 }}>
          <div><h3>Самовивіз</h3><p>Забирайте замовлення у студії на просп. Дмитра Яворницького, 72Б щодня з 9:00 до 20:00 — адміністратор підготує його до вашого візиту.</p></div>
          <div><h3>Доставка</h3><p>Новою Поштою по Україні — у відділення, поштомат або кур’єром. Відправляємо після підтвердження замовлення.</p></div>
          <div><h3>Оплата</h3><p>Після підтвердження наявності: карткою, переказом або при отриманні. Підкажемо засіб під ваш тип шкіри — просто напишіть у коментарі.</p></div>
        </section>
      </div>
    </>
  );
}
