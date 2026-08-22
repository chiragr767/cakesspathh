import type { MetadataRoute } from "next";
import { CONFIG } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/menu", "/story", "/delivery", "/privacy", "/terms", "/refund"];
  return routes.map((route) => ({
    url: `${CONFIG.siteUrl}${route}`,
    lastModified: new Date(),
  }));
}
