import index from "@/data/catalog-index.json";
import { brandById } from "@/data/shop";
import type { BagLine } from "./store";

/** Slim catalogue for the client (bag, checkout): slug, brand, name, size, price, image, variants. */
interface Item { s: string; b: string; n: string; z: string; p: number; i: string; v: { k: string; l: string; z: string; p: number; i: string }[] }
const ITEMS = index as Item[];
export const itemOf = (slug: string) => ITEMS.find((x) => x.s === slug);

/** Resolves a bag line to display data and a price (prices always come from the catalogue). */
export function lineInfo(l: BagLine) {
  if (l.slug === "cert") {
    const amount = l.amount ?? 0;
    return { title: "Подарунковий сертифікат", sub: `на суму ${amount.toLocaleString("uk-UA").replace(/ /g, " ")} ₴`, price: amount, photo: null as string | null, href: "/sertyfikaty" };
  }
  const it = itemOf(l.slug);
  if (!it) return null;
  const v = l.variant ? it.v.find((x) => x.k === l.variant) : undefined;
  if (l.variant && !v) return null;
  const brand = brandById(it.b)?.name ?? "";
  const size = v?.z || it.z;
  const opt = v && v.l && v.l !== size ? v.l : "";
  return {
    title: it.n,
    sub: [brand, opt, size].filter(Boolean).join(" · "),
    price: v ? v.p : it.p,
    photo: v?.i || it.i,
    href: `/magazyn/${it.b}/${it.s}${v ? `?v=${v.k}` : ""}`,
  };
}
