"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { money } from "@/lib/format";
import { useStore } from "@/lib/store";
import { IconPlus } from "./Icons";

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const { add } = useStore();
  return (
    <article className="pcard">
      <Link href={`/magazyn/${p.slug}`} className="pcard__img">
        <Image src={`/products/${p.slug}.jpg`} alt={`${p.brand} ${p.name}`} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" priority={priority} />
        {(p.isNew || p.hit) && <span className="pcard__tag">{p.isNew ? "Новинка" : "Обирають у студії"}</span>}
      </Link>
      <button className="pcard__add" onClick={() => add(p.slug)} aria-label={`Додати ${p.name} у кошик`}><IconPlus /></button>
      <Link href={`/magazyn/${p.slug}`} className="pcard__txt">
        <span className="pcard__brand">{p.brand}</span>
        <span className="pcard__name">{p.name}</span>
        <span className="pcard__kind">{p.kind} · {p.size}</span>
        <span className="pcard__price">{money(p.price)}</span>
      </Link>
    </article>
  );
}
