"use client";

import Image from "next/image";
import Link from "next/link";
import type { Card } from "@/lib/catalog";
import { brandById } from "@/data/shop";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { IconPlus } from "./Icons";

export function ProductCard({ p, priority = false, showBrand = false }: { p: Card; priority?: boolean; showBrand?: boolean }) {
  const { add } = useStore();
  const href = `/magazyn/${p.brand}/${p.slug}`;
  return (
    <article className="pcard">
      <Link href={href} className="pcard__img">
        <Image src={p.img} alt={p.name} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" priority={priority} />
        {p.options > 1 && <span className="pcard__tag">{p.options} {p.optionsLabel}</span>}
      </Link>
      {p.options > 1 ? (
        <Link href={href} className="pcard__add" aria-label={`Обрати варіант: ${p.name}`}><IconPlus /></Link>
      ) : (
        <button className="pcard__add" onClick={() => add(p.slug)} aria-label={`Додати ${p.name} у кошик`}><IconPlus /></button>
      )}
      <Link href={href} className="pcard__txt">
        <span className="pcard__brand">{showBrand ? brandById(p.brand)?.name : p.line}</span>
        <span className="pcard__name">{p.name}</span>
        {(p.sub || p.size) && <span className="pcard__kind">{[p.sub, p.size].filter(Boolean).join(" · ")}</span>}
        <span className="pcard__price">{p.from ? "від " : ""}{money(p.price)}</span>
      </Link>
    </article>
  );
}
