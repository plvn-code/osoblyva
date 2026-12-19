import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/poslugy", "/zapys", "/magazyn", "/sertyfikaty", "/pro-studiyu", "/kontakty"];
  return [...pages.map((p) => ({ url: `${site.url}${p}` })), ...PRODUCTS.map((p) => ({ url: `${site.url}/magazyn/${p.slug}` }))];
}
