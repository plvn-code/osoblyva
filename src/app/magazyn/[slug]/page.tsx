import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToBag } from "@/components/AddToBag";
import { ProductCard } from "@/components/ProductCard";
import { CATS, PRODUCTS, productBySlug } from "@/data/products";
import { money } from "@/lib/format";

type Params = Promise<{ slug: string }>;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  return p ? { title: `${p.brand} ${p.name}`, description: `${p.kind}, ${p.size}. ${p.desc}` } : {};
}

export default async function Page({ params }: { params: Params }) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const cat = CATS.find((c) => c.id === p.cat)!;
  const more = PRODUCTS.filter((x) => x.cat === p.cat && x.slug !== p.slug).slice(0, 4);
  return (
    <div className="inner-top">
      <div className="wrap">
        <p className="crumbs" style={{ padding: "18px 0 26px" }}><Link href="/magazyn">Магазин</Link> / {cat.label}</p>
        <div className="pp">
          <div className="pp__img"><Image src={`/products/${p.slug}.jpg`} alt={`${p.brand} ${p.name}`} fill priority sizes="(max-width: 860px) 100vw, 55vw" /></div>
          <div className="pp__txt">
            <span className="pp__brand">{p.brand}</span>
            <h1>{p.name}</h1>
            <p className="pp__kind">{p.kind} · {p.size}</p>
            <p className="pp__price">{money(p.price)}</p>
            <div className="pp__acts"><AddToBag slug={p.slug} /></div>
            <p className="note" style={{ marginTop: 14 }}>Самовивіз зі студії сьогодні або Нова Пошта по Україні.</p>
            <dl className="pp__dl">
              <div><dt>Опис</dt><dd>{p.desc}</dd></div>
              <div><dt>Як використовувати</dt><dd>{p.use}</dd></div>
              <div><dt>Порада майстра</dt><dd>Не впевнені, чи підійде засіб? Напишіть у коментарі до замовлення або запитайте майстра під час процедури — підберемо догляд під ваш запит.</dd></div>
            </dl>
          </div>
        </div>
        {more.length > 0 && (
          <section className="sec">
            <header className="shead"><h2 className="h-md">{cat.title}</h2><Link href="/magazyn" className="link">Усі товари</Link></header>
            <div className="pgrid pgrid--rail">{more.map((x) => <ProductCard key={x.slug} p={x} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}
