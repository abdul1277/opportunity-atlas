import type { MetadataRoute } from "next";
import { getOpportunities } from "@/lib/db";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const all = await getOpportunities();
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const p of ["", "/opportunities", "/countries", "/upcoming", "/guides"]) {
    entries.push({
      url: `${BASE}${p}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: p === "" ? 1 : 0.8,
    });
  }

  for (const o of all) {
    entries.push({
      url: `${BASE}/opportunities/${o.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return entries;
}