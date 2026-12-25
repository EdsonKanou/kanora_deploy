import type { MetadataRoute } from "next";
import { NAV_LINKS, SITE } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV_LINKS.map((l) => ({ url: new URL(l.href, SITE.url).href }));
}
