import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/adminAuth";
import { requireAdminDb } from "@/lib/supabaseAdmin";
import OpportunityForm from "@/components/OpportunityForm";
import { Opportunity } from "@/lib/types";

export default async function Edit({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const { slug } = await params;
  const db = requireAdminDb();
  const { data } = await db.from("opportunities").select("*").eq("slug", slug).maybeSingle();
  if (!data) redirect("/admin");
  const row = data as Record<string, any>;
  const item: Opportunity = {
    id: row.id, title: row.title, slug: row.slug, category: row.category, country: row.country,
    region: row.region ?? "Global", organization: row.organization, hostType: row.host_type ?? "Organization",
    fundingType: row.funding_type, summary: row.summary, description: row.description,
    benefits: row.benefits ?? [], coverage: row.coverage ?? [], costs: row.costs ?? [],
    eligibility: { nationality: "Open to all nationalities", age: "No age limit stated", education: ["Any"], field: "Any field", experience: "Not required", language: "English", other: [], ...(row.eligibility ?? {}) },
    documents: row.documents ?? [], steps: row.steps ?? [], tips: row.tips ?? [],
    officialUrl: row.official_url, applyUrl: row.apply_url,
    opensAt: row.opens_at ?? null, deadlineAt: row.deadline_at ?? null,
    timezone: row.timezone ?? "UTC", dateNote: row.date_note ?? "", duration: row.duration ?? "Varies",
    mode: row.mode ?? "onsite", featured: row.featured ?? false, verifiedAt: row.verified_at ?? "", tags: row.tags ?? [],
  };
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Edit: {item.title}</h1>
      <OpportunityForm item={item} />
    </div>
  );
}