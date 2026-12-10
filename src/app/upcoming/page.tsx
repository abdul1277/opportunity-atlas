import type { Metadata } from "next";
import Link from "next/link";
import { getOpportunities } from "@/lib/db";
import { getStatus, formatDate, monthKey } from "@/lib/status";
import Countdown from "@/components/Countdown";
import Reveal from "@/components/Reveal";
import { categoryAccent } from "@/lib/labels";

export const metadata: Metadata = { title: "Upcoming & Closing Deadlines", description: "See which global opportunities open next and which deadlines are closing soon." };

export default async function Upcoming() {
  const all = await getOpportunities();
  const opening = all.filter((o) => getStatus(o) === "upcoming" && o.opensAt).sort((a, b) => Date.parse(a.opensAt!) - Date.parse(b.opensAt!));
  const closing = all.filter((o) => ["open", "closing_soon"].includes(getStatus(o)) && o.deadlineAt).sort((a, b) => Date.parse(a.deadlineAt!) - Date.parse(b.deadlineAt!));

  const groups = new Map<string, typeof opening>();
  opening.forEach((o) => { const k = monthKey(o.opensAt!); groups.set(k, [...(groups.get(k) ?? []), o]); });

  return (
    <div className="space-y-14">
      <header>
        <h1 className="text-3xl font-bold md:text-4xl">Upcoming & Closing Deadlines</h1>
        <p className="mt-2 max-w-3xl text-muted">Plan ahead: prepare documents before applications open, and submit before the closest deadlines. Dates are indicative — confirm on the official website.</p>
      </header>

      <Reveal>
        <h2 className="mb-5 text-2xl font-bold text-warning">Closing Next</h2>
        <div className="space-y-3">
          {closing.map((o) => (
            <Link key={o.slug} href={`/opportunities/${o.slug}`} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="min-w-0">
                <span className="card-accent mb-2 block w-10" style={{ background: categoryAccent[o.category] ?? "#1d4ed8" }} />
                <p className="font-bold text-ink">{o.title}</p>
                <p className="text-sm text-muted">{o.organization} · {o.country}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-ink">{formatDate(o.deadlineAt)}</p>
                <Countdown item={o} compact />
              </div>
            </Link>
          ))}
          {closing.length === 0 && <p className="text-muted">No dated deadlines right now — many programs accept applications year round.</p>}
        </div>
      </Reveal>

      <Reveal>
        <h2 className="mb-5 text-2xl font-bold text-brand-deep">Opening Soon</h2>
        <div className="space-y-8">
          {Array.from(groups.entries()).map(([month, list]) => (
            <div key={month} className="relative border-l-2 border-line pl-6">
              <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-brand" />
              <h3 className="mb-3 text-lg font-bold text-ink">{month}</h3>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((o) => (
                  <Link key={o.slug} href={`/opportunities/${o.slug}`} className="rounded-2xl border border-indigo-200 bg-surface p-5 transition hover:-translate-y-1 hover:shadow-lg">
                    <p className="text-xs font-bold uppercase tracking-wide text-brand-deep">Opens {formatDate(o.opensAt)}</p>
                    <p className="mt-2 font-bold text-ink">{o.title}</p>
                    <p className="mt-1 text-sm text-muted">{o.country} · {o.category}</p>
                    <div className="mt-3"><Countdown item={o} compact /></div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          {groups.size === 0 && <p className="text-muted">No upcoming cycles listed yet.</p>}
        </div>
      </Reveal>
    </div>
  );
}