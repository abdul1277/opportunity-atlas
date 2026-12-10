import { cache } from "react";
import { supabase, isSupabaseConfigured } from "./supabase";
import { opportunities as seed } from "@/data/opportunities";
import { Opportunity } from "./types";

type Row = Record<string, any>;

const bySlug = new Map(seed.map((o) => [o.slug, o]));

const blank: Opportunity = {
  id: "", title: "", slug: "", category: "Scholarship", country: "Global", region: "Global",
  organization: "", hostType: "Organization", fundingType: "unknown", summary: "", description: "",
  benefits: [], coverage: [], costs: [],
  eligibility: { nationality: "Open to all nationalities", age: "No age limit stated", education: ["Any"], field: "Any field", experience: "Not required", language: "English", other: [] },
  documents: [], steps: [], tips: [], officialUrl: "", applyUrl: "",
  opensAt: null, deadlineAt: null, timezone: "UTC",
  dateNote: "Indicative cycle dates. Always confirm on the official website.",
  duration: "Varies", mode: "onsite", featured: false, verifiedAt: "", tags: [],
};

function fromRow(row: Row): Opportunity {
  const base = bySlug.get(row.slug) ?? blank;
  return {
    ...base,
    id: String(row.id ?? base.id ?? row.slug),
    title: row.title ?? base.title,
    slug: row.slug ?? base.slug,
    category: row.category ?? base.category,
    country: row.country ?? base.country,
    region: row.region ?? base.region,
    organization: row.organization ?? base.organization,
    hostType: row.host_type ?? base.hostType,
    fundingType: row.funding_type ?? base.fundingType,
    summary: row.summary ?? base.summary,
    description: row.description ?? base.description,
    benefits: row.benefits ?? base.benefits,
    coverage: row.coverage ?? base.coverage,
    costs: row.costs ?? base.costs,
    eligibility: { ...base.eligibility, ...(row.eligibility ?? {}) },
    documents: row.documents ?? base.documents,
    steps: row.steps ?? base.steps,
    tips: row.tips ?? base.tips,
    officialUrl: row.official_url ?? base.officialUrl,
    applyUrl: row.apply_url ?? base.applyUrl,
    opensAt: row.opens_at ?? base.opensAt,
    deadlineAt: row.deadline_at ?? base.deadlineAt,
    timezone: row.timezone ?? base.timezone,
    dateNote: row.date_note ?? base.dateNote,
    duration: row.duration ?? base.duration,
    mode: row.mode ?? base.mode,
    featured: row.featured ?? base.featured,
    verifiedAt: row.verified_at ?? base.verifiedAt,
    tags: row.tags ?? base.tags,
  };
}

export const getOpportunities = cache(async (): Promise<Opportunity[]> => {
  if (!isSupabaseConfigured || !supabase) return seed;
  const { data, error } = await supabase.from("opportunities").select("*");
  if (error || !data || data.length === 0) return seed;
  const rows = data.map(fromRow);
  const seen = new Set(rows.map((r) => r.slug));
  return [...rows, ...seed.filter((s) => !seen.has(s.slug))];
});

export async function getOpportunityBySlug(slug: string) {
  const all = await getOpportunities();
  return all.find((o) => o.slug === slug);
}