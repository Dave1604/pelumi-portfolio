import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { work } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...work.map((c) => ({
      url: `${SITE_URL}/work/${c.id}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
