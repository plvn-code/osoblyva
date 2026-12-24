import type { MetadataRoute } from "next";
import { BRANDS } from "@/data/shop";
import { PRODUCTS } from "@/lib/catalog";
import { TEAM } from "@/data/team";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/poslugy", "/zapys", "/magazyn", "/sertyfikaty", "/spetsialisty", "/pro-studiyu", "/kontakty"];
  return [...pages.map((p) => ({ url: `${site.url}${p}` })), ...BRANDS.map((b) => ({ url: `${site.url}/magazyn/${b.id}` })), ...PRODUCTS.map((p) => ({ url: `${site.url}/magazyn/${p.brand}/${p.slug}` })), ...TEAM.map((m) => ({ url: `${site.url}/spetsialisty/${m.slug}` }))];
}
