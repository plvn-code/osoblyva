import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { TEAM } from "@/data/team";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/poslugy", "/zapys", "/magazyn", "/sertyfikaty", "/spetsialisty", "/pro-studiyu", "/kontakty"];
  return [...pages.map((p) => ({ url: `${site.url}${p}` })), ...PRODUCTS.map((p) => ({ url: `${site.url}/magazyn/${p.slug}` })), ...TEAM.map((m) => ({ url: `${site.url}/spetsialisty/${m.slug}` }))];
}
