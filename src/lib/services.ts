import data from "@/data/services.json";
import type { Kind } from "@/data/team";

/** Price list from the studio's Altegio (scripts/services.py). Directions → groups → services → variants (60/90 хв…). */
export interface Variant { id: number; dur: number | null; dl: string | null; price: number; label?: string }
export interface Service { name: string; addon: boolean; desc: string[]; variants: Variant[] }
export interface Group { key: string; title: string; items: Service[] }
export interface Direction { slug: string; title: string; groups: Group[] }

export const DIRECTIONS = data as Direction[];

/** Copy + photos per direction (photos: frames from the studio's own reels). */
export const DIR_META: Record<string, { short: string; lead: string; photo: string; kind: Kind | "any" }> = {
  "ruchnyi-masazh": {
    short: "Релакс, лімфодренаж, спортивний, остеопатичний підхід",
    lead: "Авторські техніки, у яких поєднуються глибока робота з м’язами, лімфодренаж і повне розслаблення. Спеціаліст підлаштовує тиск і техніку під ваш стан і запит.",
    photo: "/media/manual.jpg",
    kind: "manual",
  },
  "aparatnyi-masazh": {
    short: "Starvac, Endospheres Therapy, пресотерапія LX9 max",
    lead: "Представлені апаратні методики Starvac, Endospheres, а також пресотерапія LX9 max. Для корекції фігури, лімфодренажу та якості шкіри. Видимий результат — вже після першого сеансу.",
    photo: "/media/endo.jpg",
    kind: "device",
  },
  "doglyad-za-tilom": {
    short: "Обгортання AROSHA, Styx, Bruno Vassari, Comfort Zone",
    lead: "Професійні обгортання італійських брендів AROSHA та Comfort Zone, іспанського бренду Bruno Vassari та австрійського Styx Aromaderm — дренаж, ліполіз, тонус і детокс.",
    photo: "/media/wrap.jpg",
    kind: "device",
  },
  oblychchia: {
    short: "Масаж обличчя, букальний масаж, догляди Comfort Zone",
    lead: "Міо- та лімфодренажні техніки, апаратний масаж і професійні догляди Comfort Zone — для чіткого овалу, сяйва й зволоження.",
    photo: "/media/face.jpg",
    kind: "any",
  },
  "spa-rytualy": {
    short: "SPA La Sultane de Saba, пілінг, догляд для рук і ніг",
    lead: "Ритуали, у яких час сповільнюється: скрабування, живлення шкіри, ароматичні олії та тиша.",
    photo: "/media/candle.jpg",
    kind: "any",
  },
};

export interface FlatService { id: number; name: string; group: string; dir: string; variant: Variant; addon: boolean }

export const ALL: FlatService[] = DIRECTIONS.flatMap((d) =>
  d.groups.flatMap((g) => g.items.flatMap((s) => s.variants.map((v) => ({ id: v.id, name: s.name, group: g.title, dir: d.slug, variant: v, addon: s.addon })))),
);
export const byId = (id: number) => ALL.find((s) => s.id === id);

export const variantLabel = (v: Variant) => [v.label, v.dl].filter(Boolean).join(" · ");
export const minPrice = (d: Direction) => Math.min(...d.groups.flatMap((g) => g.items.filter((s) => !s.addon).flatMap((s) => s.variants.map((v) => v.price))));
/** Approximate duration for the booking summary when Altegio has none. */
export const estDur = (v: Variant) => v.dur ?? 60;

/** The price list narrowed to the given Altegio service ids (e.g. what one specialist performs). */
export function directionsFor(ids: number[]): Direction[] {
  const set = new Set(ids);
  return DIRECTIONS.map((d) => ({
    ...d,
    groups: d.groups
      .map((g) => ({ ...g, items: g.items.map((s) => ({ ...s, variants: s.variants.filter((v) => set.has(v.id)) })).filter((s) => s.variants.length) }))
      .filter((g) => g.items.length),
  })).filter((d) => d.groups.length);
}
