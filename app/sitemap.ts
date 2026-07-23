import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/business";

// Single-page public site — /admin is intentionally excluded.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
