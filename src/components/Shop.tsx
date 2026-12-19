"use client";

import { useMemo, useState } from "react";
import { BRANDS, CATS, PRODUCTS, recRank, type Cat } from "@/data/products";
import { plural } from "@/lib/format";
import { ProductCard } from "./ProductCard";

export function Shop() {
  const [cat, setCat] = useState<Cat | "all">("all");
  const [brand, setBrand] = useState("all");
  const [sort, setSort] = useState("rec");
  const list = useMemo(() => {
    const l = PRODUCTS.filter((p) => (cat === "all" || p.cat === cat) && (brand === "all" || p.brand === brand));
    if (sort === "asc") return [...l].sort((a, b) => a.price - b.price);
    if (sort === "desc") return [...l].sort((a, b) => b.price - a.price);
    return [...l].sort((a, b) => recRank(a.slug) - recRank(b.slug));
  }, [cat, brand, sort]);
  return (
    <>
      <div className="shopbar">
        <div className="tabs" role="tablist">
          <button className={cat === "all" ? "is-on" : undefined} onClick={() => setCat("all")}>Усі</button>
          {CATS.map((c) => <button key={c.id} className={cat === c.id ? "is-on" : undefined} onClick={() => setCat(c.id)}>{c.label}</button>)}
        </div>
        <div className="shopbar__r">
          <span className="shopbar__n">{list.length} {plural(list.length, "товар", "товари", "товарів")}</span>
          <select value={brand} onChange={(e) => setBrand(e.target.value)} aria-label="Бренд">
            <option value="all">Усі бренди</option>
            {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Сортування">
            <option value="rec">Рекомендовані</option>
            <option value="asc">Ціна ↑</option>
            <option value="desc">Ціна ↓</option>
          </select>
        </div>
      </div>
      <div className="pgrid">
        {list.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 4} />)}
      </div>
    </>
  );
}
