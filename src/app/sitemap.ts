import type { MetadataRoute } from "next";
import { getOpportunities } from "@/lib/db";

const BASE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://opportunity-atlas-hub.vercel.app").replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const all = await getOpportunities();
  const now = new Date();
  const staticPages = [
    ["", 1],
    ["/opportunities", 0.9],
    ["/countries", 0.75],
    ["/upcoming", 0.75],
    ["/guides", 0.75],
    ["/about", 0.5],
    ["/contact", 0.4],
    ["/editorial-policy", 0.4],
    ["/privacy-policy", 0.3],
    ["/terms", 0.3],
  ] as const;

  const entries: MetadataRoute.Sitemap = staticPages.map(([path, priority]) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/opportunities" ? "daily" : "monthly",
    priority,
  }));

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