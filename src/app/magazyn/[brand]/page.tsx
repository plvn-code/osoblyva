import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShopGrid } from "@/components/ShopGrid";
import { BRANDS, brandById } from "@/data/shop";
import { card, linesOf, ofBrand } from "@/lib/catalog";

type Params = Promise<{ brand: string }>;
export function generateStaticParams() {
  return BRANDS.map((b) => ({ brand: b.id }));
}
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const b = brandById((await params).brand);
  return b ? { title: `${b.name} — купити в Дніпрі`, description: b.intro[0] } : {};
}

export default async function Page({ params }: { params: Params }) {
  const b = brandById((await params).brand);
  if (!b) notFound();
  const lines = linesOf(b.id);
  const cards = ofBrand(b.id)
    .map((p, i) => ({ p, i }))
    .sort((x, y) => lines.indexOf(x.p.line) - lines.indexOf(y.p.line) || x.i - y.i)
    .map(({ p }) => card(p));
  return (
    <>
      <header className="bhead wrap">
        <p className="crumbs"><Link href="/magazyn">Магазин</Link> / {b.name}</p>
        <div className="bhead__in">
          <div>
            <span className="eyebrow">{b.origin}</span>
            <h1 className="h-xl">{b.name}</h1>
            <p className="script">{b.tagline}</p>
          </div>
          <div className="bhead__txt">{b.intro.map((t) => <p key={t} className="lead">{t}</p>)}</div>
        </div>
        <nav className="bswitch" aria-label="Інші бренди">
          {BRANDS.map((x) => <Link key={x.id} href={`/magazyn/${x.id}`} className={x.id === b.id ? "is-on" : undefined}>{x.name}</Link>)}
        </nav>
      </header>
      <div className="wrap" style={{ paddingBottom: "clamp(64px, 8vw, 120px)" }}>
        <ShopGrid cards={cards} lines={lines} linesLabel={b.linesLabel} />
      </div>
    </>
  );
}
