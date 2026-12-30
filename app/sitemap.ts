import type { MetadataRoute } from "next";
import { programmes } from "@/lib/content";
import { policies } from "@/lib/policies";
import { SITE_URL, navLinks } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navLinks.map((l) => l.href),
    "/partnership",
    "/contact",
    "/donate",
    ...programmes.map((p) => `/programmes/${p.slug}`),
    ...policies.filter((p) => !p.draft).map((p) => `/policies/${p.slug}`),
  ].map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
