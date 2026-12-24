import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PriceList } from "@/components/PriceList";
import { DIRECTIONS, DIR_META } from "@/lib/services";

export const metadata: Metadata = {
  title: "Послуги та ціни",
  description: "Повний прайс OSOBLYVA: ручний масаж, Starvac, Endospheres, пресотерапія, обгортання AROSHA, Styx, Bruno Vassari, догляди Comfort Zone, SPA-ритуали.",
};

export default function Services() {
  return (
    <>
      <header className="phead wrap wrap--narrow">
        <span className="eyebrow">Прайс студії</span>
        <h1 className="h-xl">Послуги та ціни</h1>
        <p className="lead">
          Ціни вказані за одну процедуру. Спеціаліст підбере програму під ваш запит — а якщо сумніваєтесь, оберіть процедуру, і адміністратор допоможе під час підтвердження запису.
        </p>
      </header>
      <nav className="dirnav" aria-label="Напрями">
        <div className="wrap dirnav__in">
          {DIRECTIONS.map((d) => <a key={d.slug} href={`#${d.slug}`}>{d.title}</a>)}
        </div>
      </nav>
      <div className="wrap">
        {DIRECTIONS.map((d) => {
          const m = DIR_META[d.slug];
          return (
            <section key={d.slug} id={d.slug} className="pdir">
              <aside className="pdir__side">
                <div className="pdir__img"><Image src={m.photo} alt="" fill sizes="(max-width: 860px) 100vw, 30vw" /></div>
                <h2 className="h-lg">{d.title}</h2>
                <p className="lead">{m.lead}</p>
                <Link href={`/zapys?dir=${d.slug}`} className="btn btn--line">Записатися</Link>
              </aside>
              <PriceList groups={d.groups} />
            </section>
          );
        })}
      </div>
    </>
  );
}
