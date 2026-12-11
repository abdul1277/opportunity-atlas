import { Opportunity } from "./types";

export function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}

export function toRow(o: Opportunity) {
  return {
    id: o.id,
    title: o.title,
    slug: o.slug,
    category: o.category,
    country: o.country,
    region: o.region,
    organization: o.organization,
    host_type: o.hostType,
    funding_type: o.fundingType,
    summary: o.summary,
    description: o.description,
    benefits: o.benefits,
    coverage: o.coverage,
    costs: o.costs,
    eligibility: o.eligibility,
    documents: o.documents,
    steps: o.steps,
    tips: o.tips,
    official_url: o.officialUrl,
    apply_url: o.applyUrl,
    opens_at: o.opensAt,
    deadline_at: o.deadlineAt,
    timezone: o.timezone,
    date_note: o.dateNote,
    duration: o.duration,
    mode: o.mode,
    featured: o.featured,
    verified_at: o.verifiedAt || null,
    tags: o.tags,
  };
}

export function lines(v: string): string[] {
  return v.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
}

export function commas(v: string): string[] {
  return v.split(",").map((s) => s.trim()).filter(Boolean);
}