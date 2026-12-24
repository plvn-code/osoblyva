import "server-only";
import data from "@/data/catalog.json";
import { BRANDS, type Area, type BrandId } from "@/data/shop";

export interface Variant { key: string; label: string; size: string; price: number; img: string }
export interface Section { title: string; items: string[] }
export interface Product {
  brand: BrandId; slug: string; name: string; sub: string; line: string; area: Area; size: string; price: number; sku: string;
  desc: string[]; sections: Section[]; src: string; img: string; gallery: string[]; variants: Variant[];
}
/** What a grid card needs (kept small — passed to client components). */
export interface Card {
  brand: BrandId; slug: string; name: string; sub: string; line: string; area: Area; size: string; price: number; img: string;
  from: boolean; options: number; optionsLabel: string;
}

export const PRODUCTS = data as Product[];
export const productOf = (brand: string, slug: string) => PRODUCTS.find((p) => p.brand === brand && p.slug === slug);
export const ofBrand = (brand: string) => PRODUCTS.filter((p) => p.brand === brand);

function optionsLabel(p: Product) {
  const has = (re: RegExp) => p.variants.some((v) => re.test(v.label));
  if (has(/банан|шоколад|полуниц/i)) return "смаки";
  if (has(/запаск/i)) return "формати";
  if (has(/edition/i)) return "варіанти";
  if (p.variants.some((v) => v.label && !/^\d/.test(v.label))) return "відтінки";
  return has(/пар|шт/) ? "варіанти" : "обʼєми";
}
export function card(p: Product): Card {
  const prices = p.variants.map((v) => v.price);
  return {
    brand: p.brand, slug: p.slug, name: p.name, sub: p.sub, line: p.line, area: p.area, size: p.size, price: p.price, img: p.img,
    from: prices.length > 1 && Math.min(...prices) !== Math.max(...prices), options: p.variants.length,
    optionsLabel: p.variants.length ? optionsLabel(p) : "",
  };
}

/** Lines present in a brand, in the brand's own order. */
export function linesOf(brand: BrandId) {
  const order = BRANDS.find((b) => b.id === brand)?.lines ?? [];
  const present = new Set(ofBrand(brand).map((p) => p.line));
  return [...order.filter((l) => present.has(l)), ...[...present].filter((l) => !order.includes(l))];
}

/** Hand-picked for the home page and the shop landing: bestsellers across brands (by article / slug). */
const PICKS = ["12107", "12200", "11987", "3700448606075", "brush-on-shield", "LMSSE", "big-effing-clip-in-s-more-love", "3700448608154", "12108", "face-shield-flex", "3700448602404", "12416"];
export const picks = () =>
  PICKS.map((k) => PRODUCTS.find((p) => p.sku === k || p.slug === k)).filter((p): p is Product => Boolean(p));
