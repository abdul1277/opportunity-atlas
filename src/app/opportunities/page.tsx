import type { Metadata } from "next";
import OpportunityList from "@/components/OpportunityList";
import { getOpportunities } from "@/lib/db";

export const metadata: Metadata = {
  title: "Explore Opportunities",
  description:
    "Search and filter global scholarships, internships, fellowships, visas, summits, conferences, youth, exchange and travel programs.",
};

type SP = { [key: string]: string | string[] | undefined };

export default async function Page({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const one = (k: string) => {
    const v = sp[k];
    return Array.isArray(v) ? v[0] ?? "" : v ?? "";
  };
  const items = await getOpportunities();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold md:text-4xl">Explore Opportunities</h1>
        <p className="mt-2 max-w-3xl text-muted">
          Filter by keyword, category, funding, country, study level, delivery mode and deadline status. Every listing includes
          eligibility, documents and a step-by-step application path.
        </p>
      </div>
      <OpportunityList
        items={items}
        initial={{
          q: one("q"),
          category: one("category") || "All",
          funding: one("funding") || "All",
          country: one("country") || "All",
          level: one("level") || "All",
          mode: one("mode") || "All",
          status: one("status") || "All",
          sort: one("sort") || "featured",
        }}
      />
    </div>
  );
}