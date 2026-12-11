import { cache } from "react";
import { supabase, isSupabaseConfigured } from "./supabase";
import { opportunities as seed } from "@/data/opportunities";
import { Opportunity } from "./types";

type Row = Record<string, any>;

function fromRow(row: Row): Opportunity {
  return {
    id: String(row.id),
    title: row.title,
    slug: row.slug,
    category: row.category,
    country: row.country,
    region: row.region ?? "Global",
    organization: row.organization,
    hostType: row.host_type ?? "Organization",
    fundingType: row.funding_type,
    summary: row.summary,
    description: row.description,
    benefits: row.benefits ?? [],
    coverage: row.coverage ?? [],
    costs: row.costs ?? [],
    eligibility: { nationality: "Open to all nationalities", age: "No age limit stated", education: ["Any"], field: "Any field", experience: "Not required", language: "English", other: [], ...(row.eligibility ?? {}) },
    documents: row.documents ?? [],
    steps: row.steps ?? [],
    tips: row.tips ?? [],
    officialUrl: row.official_url,
    applyUrl: row.apply_url,
    opensAt: row.opens_at ?? null,
    deadlineAt: row.deadline_at ?? null,
    timezone: row.timezone ?? "UTC",
    dateNote: row.date_note ?? "Indicative cycle dates. Always confirm on the official website.",
    duration: row.duration ?? "Varies",
    mode: row.mode ?? "onsite",
    featured: row.featured ?? false,
    verifiedAt: row.verified_at ?? "",
    tags: row.tags ?? [],
  };
}

export const getOpportunities = cache(async (): Promise<Opportunity[]> => {
  if (!isSupabaseConfigured || !supabase) return seed;
  const { data, error } = await supabase.from("opportunities").select("*");
  if (error || !data || data.length === 0) return seed;
  return data.map(fromRow);
});

export async function getOpportunityBySlug(slug: string) {
  const all = await getOpportunities();
  return all.find((o) => o.slug === slug);
}