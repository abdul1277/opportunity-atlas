import type { Metadata } from "next";
import Link from "next/link";
import { getOpportunities } from "@/lib/db";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Browse by Country", description: "Explore scholarships, internships, visas and programs by destination country." };

export default async function Countries() {
  const all = await getOpportunities();
  const map = new Map<string, { total: number; funded: number; region: string }>();
  all.forEach((o) => {
    const cur = map.get(o.country) ?? { total: 0, funded: 0, region: o.region };
    cur.total += 1;
    if (o.fundingType === "fully_funded") cur.funded += 1;
    map.set(o.country, cur);
  });
  const rows = Array.from(map.entries()).sort((a, b) => b[1].total - a[1].total);

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold md:text-4xl">Browse by Country</h1>
        <p className="mt-2 max-w-3xl text-muted">Pick a destination to see every scholarship, internship, fellowship, visa route and program available there.</p>
      </header>
      <Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rows.map(([country, v]) => (
            <Link key={country} href={`/opportunities?country=${encodeURIComponent(country)}`} className="group rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-teal hover:shadow-lg">
              <p className="text-xs font-bold uppercase tracking-wide text-muted">{v.region}</p>
              <p className="mt-1 text-lg font-bold text-ink group-hover:text-teal">{country}</p>
              <p className="mt-3 text-sm text-muted">{v.total} program{v.total === 1 ? "" : "s"}</p>
              <p className="mt-1 text-sm font-bold text-success">{v.funded} fully funded</p>
            </Link>
          ))}
        </div>
      </Reveal>
    </div>
  );
}