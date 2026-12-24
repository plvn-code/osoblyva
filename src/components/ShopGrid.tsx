"use client";

import { useMemo, useState } from "react";
import type { Card } from "@/lib/catalog";
import { AREAS, type Area } from "@/data/shop";
import { plural } from "@/lib/format";
import { IconSearch } from "./Icons";
import { ProductCard } from "./ProductCard";

/** Brand catalogue: area tabs (обличчя / тіло / …), line chips, search, sort. */
export function ShopGrid({ cards, lines, linesLabel, showBrand = false }: { cards: Card[]; lines: string[]; linesLabel: string; showBrand?: boolean }) {
  const [area, setArea] = useState<Area | "all">("all");
  const [line, setLine] = useState("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("rec");
  const areas = AREAS.filter((a) => cards.some((c) => c.area === a.id));
  const linesHere = lines.filter((l) => cards.some((c) => c.line === l && (area === "all" || c.area === area)));
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const l = cards.filter(
      (c) => (area === "all" || c.area === area) && (line === "all" || c.line === line) && (!needle || `${c.name} ${c.sub} ${c.line}`.toLowerCase().includes(needle)),
    );
    if (sort === "asc") return [...l].sort((a, b) => a.price - b.price);
    if (sort === "desc") return [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [cards, area, line, q, sort]);

  return (
    <>
      <div className="shopbar">
        <div className="tabs" role="tablist" aria-label="Розділ" style={areas.length < 2 ? { visibility: "hidden" } : undefined}>
          <button className={area === "all" ? "is-on" : undefined} onClick={() => { setArea("all"); setLine("all"); }}>Усі</button>
          {areas.map((a) => (
            <button key={a.id} className={area === a.id ? "is-on" : undefined} onClick={() => { setArea(a.id); setLine("all"); }}>{a.label}</button>
          ))}
        </div>
        <div className="shopbar__r">
          <label className="shopsearch">
            <IconSearch />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Пошук" aria-label="Пошук товару" />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Сортування">
            <option value="rec">Рекомендовані</option>
            <option value="asc">Ціна ↑</option>
            <option value="desc">Ціна ↓</option>
          </select>
        </div>
      </div>
      {linesHere.length > 1 && (
        <div className="lines" role="group" aria-label={linesLabel}>
          <span className="lines__t">{linesLabel}</span>
          <button className={`chip${line === "all" ? " chip--on" : ""}`} onClick={() => setLine("all")}>Усі</button>
          {linesHere.map((l) => (
            <button key={l} className={`chip${line === l ? " chip--on" : ""}`} onClick={() => setLine(l)}>{l}</button>
          ))}
        </div>
      )}
      <p className="shopbar__n">{list.length} {plural(list.length, "засіб", "засоби", "засобів")}</p>
      <div className="pgrid">
        {list.map((c, i) => <ProductCard key={c.slug} p={c} priority={i < 4} showBrand={showBrand} />)}
      </div>
      {list.length === 0 && <p className="note" style={{ padding: "40px 0" }}>Нічого не знайдено. Спробуйте інший запит або напишіть нам — підберемо засіб.</p>}
    </>
  );
}
