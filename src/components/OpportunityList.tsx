"use client";
import { useMemo, useState } from "react";
import { Opportunity } from "@/lib/types";
import { CATEGORIES, LEVELS, fundingLabels } from "@/lib/labels";
import { getStatus } from "@/lib/status";
import OpportunityCard from "./OpportunityCard";

type Filters = { q: string; category: string; funding: string; country: string; level: string; mode: string; status: string; sort: string };

export default function OpportunityList({ items, initial }: { items: Opportunity[]; initial?: Partial<Filters> }) {
  const [f, setF] = useState<Filters>({ q: "", category: "All", funding: "All", country: "All", level: "All", mode: "All", status: "All", sort: "featured", ...initial });
  const set = (k: keyof Filters, v: string) => setF((p) => ({ ...p, [k]: v }));

  const countries = useMemo(() => Array.from(new Set(items.map((i) => i.country))).sort(), [items]);
  const fundings = useMemo(() => Array.from(new Set(items.map((i) => i.fundingType))), [items]);
  const modes = useMemo(() => Array.from(new Set(items.map((i) => i.mode).filter(Boolean))).sort(), [items]);

  const results = useMemo(() => {
    const q = f.q.toLowerCase().trim();
    const list = items.filter((i) => {
      const st = getStatus(i);
      const hay = `${i.title} ${i.organization} ${i.country} ${i.category} ${i.summary} ${i.tags.join(" ")}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (f.category !== "All" && i.category !== f.category) return false;
      if (f.funding !== "All" && i.fundingType !== f.funding) return false;
      if (f.country !== "All" && i.country !== f.country) return false;
      if (f.mode !== "All" && i.mode !== f.mode) return false;
      if (f.status !== "All" && st !== f.status) return false;
      if (f.level !== "All" && !(i.eligibility.education.includes(f.level) || i.eligibility.education.includes("Any"))) return false;
      return true;
    });
    const rank = (i: Opportunity) => { const s = getStatus(i); return s === "closing_soon" ? 0 : s === "open" ? 1 : s === "rolling" ? 2 : s === "upcoming" ? 3 : 4; };
    if (f.sort === "title") return [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (f.sort === "deadline") return [...list].sort((a, b) => (a.deadlineAt ? Date.parse(a.deadlineAt) : Infinity) - (b.deadlineAt ? Date.parse(b.deadlineAt) : Infinity));
    if (f.sort === "status") return [...list].sort((a, b) => rank(a) - rank(b));
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured) || rank(a) - rank(b));
  }, [items, f]);

  const chips = (Object.keys(f) as (keyof Filters)[]).filter((k) => k !== "sort" && f[k] && f[k] !== "All" && !(k === "q" && f.q === ""));
  const field = "w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-blue-100";
  const reset = () => setF({ q: "", category: "All", funding: "All", country: "All", level: "All", mode: "All", status: "All", sort: "featured" });

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-4 mb-6 border-b border-line bg-paper/95 px-4 py-4 backdrop-blur">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8">
          <input value={f.q} onChange={(e) => set("q", e.target.value)} placeholder="Search programs..." aria-label="Search" className={`${field} xl:col-span-2`} />
          <select value={f.category} onChange={(e) => set("category", e.target.value)} aria-label="Category" className={field}>
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={f.funding} onChange={(e) => set("funding", e.target.value)} aria-label="Funding" className={field}>
            <option value="All">All funding</option>
            {fundings.map((c) => <option key={c} value={c}>{fundingLabels[c]}</option>)}
          </select>
          <select value={f.country} onChange={(e) => set("country", e.target.value)} aria-label="Country" className={field}>
            <option value="All">All countries</option>
            {countries.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={f.level} onChange={(e) => set("level", e.target.value)} aria-label="Level" className={field}>
            <option value="All">All levels</option>
            {LEVELS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={f.mode} onChange={(e) => set("mode", e.target.value)} aria-label="Study or work mode" className={field}>
            <option value="All">All modes</option>
            {modes.map((m) => <option key={m} value={m}>{m.charAt(0).toUpperCase() + m.slice(1)}</option>)}
          </select>
          <select value={f.status} onChange={(e) => set("status", e.target.value)} aria-label="Status" className={field}>
            <option value="All">Any status</option>
            <option value="open">Open</option>
            <option value="closing_soon">Closing soon</option>
            <option value="upcoming">Upcoming</option>
            <option value="rolling">Rolling</option>
            <option value="closed">Closed</option>
          </select>
          <select value={f.sort} onChange={(e) => set("sort", e.target.value)} aria-label="Sort" className={field}>
            <option value="featured">Sort: Featured</option>
            <option value="deadline">Sort: Deadline</option>
            <option value="status">Sort: Status</option>
            <option value="title">Sort: A–Z</option>
          </select>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-ink">{results.length} result{results.length === 1 ? "" : "s"}</span>
          {chips.map((k) => (
            <button key={k} onClick={() => set(k, k === "q" ? "" : "All")} className="rounded-full border border-brand/30 bg-blue-50 px-3 py-1 text-xs font-semibold text-brand hover:bg-blue-100">
              {k === "q" ? `"${f.q}"` : f[k]} ✕
            </button>
          ))}
          {chips.length > 0 && <button onClick={reset} className="text-xs font-bold text-danger hover:underline">Clear all</button>}
        </div>
      </div>

      {results.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((i) => <OpportunityCard key={i.slug} item={i} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-line bg-surface p-14 text-center">
          <p className="text-lg font-bold text-ink">No opportunities match these filters</p>
          <p className="mt-2 text-sm text-muted">Try removing a filter or searching a different keyword.</p>
          <button onClick={reset} className="mt-5 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-deep">Reset filters</button>
        </div>
      )}
    </div>
  );
}