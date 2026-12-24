import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { BRANDS } from "@/data/shop";
import { card, ofBrand, picks } from "@/lib/catalog";
import { plural } from "@/lib/format";

export const metadata: Metadata = {
  title: "Магазин",
  description: "Професійна косметика брендів студії OSOBLYVA: Comfort Zone, La Sultane de Saba, Colorescience, Bali Body. Самовивіз у Дніпрі або Нова Пошта.",
};

export default function Page() {
  return (
    <>
      <header className="phead wrap wrap--narrow">
        <span className="eyebrow">Магазин студії</span>
        <h1 className="h-xl">Домашній догляд</h1>
        <p className="lead">
          Бренди, з якими працюють наші майстри. У студії — найпопулярніші позиції, а будь-який засіб із повного асортименту бренду замовимо й надішлемо вам.
        </p>
      </header>
      <section className="wrap brands-grid">
        {BRANDS.map((b) => {
          const n = ofBrand(b.id).length;
          return (
            <Link key={b.id} href={`/magazyn/${b.id}`} className="btile" data-reveal>
              <span className={`btile__img${b.coverFull ? " btile__img--full" : ""}`}><Image src={b.cover} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" /></span>
              <span className="btile__txt">
                <span className="eyebrow">{b.origin}</span>
                <span className="btile__name">{b.name}</span>
                <span className="btile__tag">{b.tagline}</span>
                <span className="btile__n">{n} {plural(n, "засіб", "засоби", "засобів")} <i>→</i></span>
              </span>
            </Link>
          );
        })}
      </section>
      <section className="sec">
        <div className="wrap">
          <header className="shead"><h2 className="h-lg">Обирають у студії</h2></header>
          <div className="pgrid">{picks().slice(0, 8).map((p) => <ProductCard key={p.slug} p={card(p)} showBrand />)}</div>
        </div>
      </section>
      <div className="wrap">
        <section id="dostavka" className="info3 sec" style={{ paddingTop: 0 }}>
          <div><h3>Самовивіз</h3><p>Забирайте замовлення у студії на просп. Дмитра Яворницького, 72Б щодня з 9:00 до 20:00 — адміністратор підготує його до вашого візиту.</p></div>
          <div><h3>Доставка</h3><p>Новою Поштою по Україні — у відділення, поштомат або курʼєром. Позиції, яких немає в студії, замовляємо в офіційного дистрибʼютора бренду.</p></div>
          <div><h3>Оплата</h3><p>Після підтвердження наявності: карткою, переказом або при отриманні. Підкажемо засіб під ваш тип шкіри — просто напишіть у коментарі.</p></div>
        </section>
      </div>
    </>
  );
}
