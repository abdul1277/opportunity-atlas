import type { Metadata } from "next";
import OpportunityList from "@/components/OpportunityList";
import { getOpportunities } from "@/lib/db";

export const metadata: Metadata = {
  title: "Explore Opportunities",
  description: "Search and filter global scholarships, internships, fellowships, visas, summits, conferences, youth, exchange and travel programs.",
};

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const items = await getOpportunities();
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold md:text-4xl">Explore Opportunities</h1>
        <p className="mt-2 max-w-3xl text-muted">Filter by category, funding, country, study level and deadline status. Every listing includes eligibility, documents and a step-by-step application path.</p>
      </div>
      <OpportunityList items={items} initial={{ q: sp.q ?? "", category: sp.category ?? "All", funding: sp.funding ?? "All", country: sp.country ?? "All", level: sp.level ?? "All", status: sp.status ?? "All", sort: sp.sort ?? "featured" }} />
    </div>
  );
}