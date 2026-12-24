import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductView } from "@/components/ProductView";
import { brandById } from "@/data/shop";
import { PRODUCTS, card, ofBrand, productOf } from "@/lib/catalog";

type Params = Promise<{ brand: string; slug: string }>;
type Search = Promise<{ v?: string }>;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ brand: p.brand, slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { brand, slug } = await params;
  const p = productOf(brand, slug);
  const b = brandById(brand);
  return p && b ? { title: `${b.name} ${p.name}`, description: [p.sub, p.desc[0]].filter(Boolean).join(". ").slice(0, 300) } : {};
}

export default async function Page({ params, searchParams }: { params: Params; searchParams: Search }) {
  const { brand, slug } = await params;
  const { v } = await searchParams;
  const p = productOf(brand, slug);
  const b = brandById(brand);
  if (!p || !b) notFound();
  const more = ofBrand(brand).filter((x) => x.line === p.line && x.slug !== p.slug).slice(0, 4);
  const details = (
    <div className="pp__dl">
      {p.desc.length > 0 && (
        <details open>
          <summary>Опис</summary>
          <div>{p.desc.map((t, i) => <p key={i}>{t}</p>)}</div>
        </details>
      )}
      {p.sections.map((s) => (
        <details key={s.title}>
          <summary>{s.title}</summary>
          <div>
            {s.items.length > 1 && s.items.every((t) => t.length < 220) ? <ul>{s.items.map((t, i) => <li key={i}>{t.replace(/^•\s*/, "")}</li>)}</ul> : s.items.map((t, i) => <p key={i}>{t.replace(/^•\s*/, "")}</p>)}
          </div>
        </details>
      ))}
      <details>
        <summary>Порада спеціаліста</summary>
        <div><p>Не впевнені, чи підійде засіб? Напишіть у коментарі до замовлення або запитайте спеціаліста під час процедури — підберемо догляд під ваш запит.</p></div>
      </details>
    </div>
  );
  return (
    <div className="inner-top">
      <div className="wrap">
        <p className="crumbs" style={{ padding: "18px 0 26px" }}>
          <Link href="/magazyn">Магазин</Link> / <Link href={`/magazyn/${b.id}`}>{b.name}</Link> / {p.line}
        </p>
        <ProductView slug={p.slug} name={p.name} gallery={p.gallery} price={p.price} size={p.size} variants={p.variants} initial={v} after={details}>
          <Link href={`/magazyn/${b.id}`} className="pp__brand">{b.name}</Link>
          <h1>{p.name}</h1>
          {p.sub && <p className="pp__kind">{p.sub}</p>}
          <p className="pp__line">{b.linesLabel === "Аромати" ? "Аромат" : b.linesLabel === "Лінії" ? "Лінія" : "Категорія"}: {p.line}</p>
        </ProductView>
        {more.length > 0 && (
          <section className="sec">
            <header className="shead"><h2 className="h-md">{p.line}</h2><Link href={`/magazyn/${b.id}`} className="link">Усі засоби {b.name}</Link></header>
            <div className="pgrid pgrid--rail">{more.map((x) => <ProductCard key={x.slug} p={card(x)} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}
