import { productBySlug } from "@/data/products";
import type { BagLine } from "./store";

/** Resolves a bag line to display data and a price (prices always come from the catalogue). */
export function lineInfo(l: BagLine) {
  if (l.slug === "cert") {
    const amount = l.amount ?? 0;
    return { title: "Подарунковий сертифікат", sub: `на суму ${amount.toLocaleString("uk-UA").replace(/ /g, " ")} ₴`, price: amount, photo: null as string | null, href: "/sertyfikaty" };
  }
  const p = productBySlug(l.slug);
  if (!p) return null;
  return { title: p.name, sub: `${p.brand} · ${p.size}`, price: p.price, photo: `/products/${p.slug}.jpg`, href: `/magazyn/${p.slug}` };
}
