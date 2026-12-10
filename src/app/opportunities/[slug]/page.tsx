import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getOpportunities, getOpportunityBySlug } from "@/lib/db";
import { fundingLabels, fundingClasses, statusLabels, statusClasses, categoryAccent } from "@/lib/labels";
import { getStatus, formatDate } from "@/lib/status";
import OpportunityCard from "@/components/OpportunityCard";
import Countdown from "@/components/Countdown";
import CopyLink from "@/components/CopyLink";
import DocumentChecklist from "@/components/DocumentChecklist";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const o = await getOpportunityBySlug(slug);
  return { title: o ? o.title : "Opportunity", description: o?.summary };
}

export default async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const o = await getOpportunityBySlug(slug);
  if (!o) notFound();

  const all = await getOpportunities();
  const related = all.filter((x) => x.category === o.category && x.slug !== o.slug).slice(0, 3);
  const status = getStatus(o);
  const accent = categoryAccent[o.category] ?? "#1d4ed8";
  const e = o.eligibility;

  const facts = [
    ["Category", o.category], ["Host", o.organization], ["Host type", o.hostType],
    ["Country", o.country], ["Region", o.region], ["Duration", o.duration],
    ["Mode", o.mode], ["Funding", fundingLabels[o.fundingType]],
  ];

  return (
    <div>
      <Link href="/opportunities" className="mb-6 inline-block text-sm font-semibold text-brand hover:underline">← Back to Explore</Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <article className="min-w-0 rounded-3xl border border-line bg-surface p-6 shadow-sm md:p-10">
          <div className="card-accent mb-5 w-16" style={{ background: accent }} />
          <div className="mb-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-ink">{o.category}</span>
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${fundingClasses[o.fundingType]}`}>{fundingLabels[o.fundingType]}</span>
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusClasses[status]}`}>{statusLabels[status]}</span>
          </div>
          <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">{o.title}</h1>
          <p className="mt-2 text-lg text-muted">{o.organization} · {o.country}</p>

          <section className="mt-8">
            <h2 className="mb-3 text-xl font-bold">Overview</h2>
            <p className="leading-relaxed text-muted">{o.description}</p>
          </section>

          {o.benefits.length > 0 && (
            <section className="mt-8">
              <h2 className="mb-3 text-xl font-bold">Benefits & Funding</h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {o.benefits.map((b) => (
                  <div key={b} className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-ink">
                    <span className="mt-0.5 text-success">✓</span>{b}
                  </div>
                ))}
              </div>
              {o.coverage.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {o.coverage.map((c) => <span key={c} className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal">{c}</span>)}
                </div>
              )}
              {o.costs.length > 0 && (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="text-sm font-bold text-warning">Costs you may need to cover</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink">{o.costs.map((c) => <li key={c}>{c}</li>)}</ul>
                </div>
              )}
            </section>
          )}

          <section className="mt-8">
            <h2 className="mb-3 text-xl font-bold">Who Can Apply</h2>
            <dl className="grid gap-3 sm:grid-cols-2">
              {[["Nationality", e.nationality], ["Age", e.age], ["Study level", e.education.join(", ")], ["Field", e.field], ["Experience", e.experience], ["Language", e.language]].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-line bg-paper p-4">
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">{k}</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            {e.other.length > 0 && <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">{e.other.map((x) => <li key={x}>{x}</li>)}</ul>}
          </section>

          <section className="mt-8">
            <h2 className="mb-3 text-xl font-bold">Required Documents</h2>
            <p className="mb-4 text-sm text-muted">Tick items as you prepare them. Progress is saved in your browser.</p>
            <DocumentChecklist slug={o.slug} documents={o.documents} />
          </section>

          <section className="mt-8">
            <h2 className="mb-3 text-xl font-bold">How to Apply</h2>
            <ol className="space-y-3">
              {o.steps.map((s, i) => (
                <li key={i} className="flex gap-3 rounded-xl border border-line bg-paper p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: accent }}>{i + 1}</span>
                  <span className="text-sm leading-relaxed text-ink">{s}</span>
                </li>
              ))}
            </ol>
          </section>

          {o.tips.length > 0 && (
            <section className="mt-8">
              <h2 className="mb-3 text-xl font-bold">Application Tips</h2>
              <ul className="space-y-2">{o.tips.map((t) => <li key={t} className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm text-ink">💡 {t}</li>)}</ul>
            </section>
          )}

          <section className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-ink">
            <p className="font-bold text-warning">Verify before you apply</p>
            <p className="mt-1">{o.dateNote} Requirements, funding and deadlines change. Confirm everything on the official website.</p>
          </section>
        </article>

        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Deadline status</p>
            <div className="mt-2"><Countdown item={o} /></div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-3"><span className="text-muted">Opens</span><span className="text-right font-semibold">{formatDate(o.opensAt)}</span></div>
              <div className="flex justify-between gap-3"><span className="text-muted">Closes</span><span className="text-right font-semibold">{formatDate(o.deadlineAt)}</span></div>
            </div>
            <a href={o.applyUrl} target="_blank" rel="noopener noreferrer" className="mt-5 block rounded-xl bg-brand px-5 py-3.5 text-center text-sm font-bold text-white shadow-lg transition hover:bg-brand-deep">Apply on Official Website</a>
            <a href={o.officialUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block rounded-xl border border-line px-5 py-3 text-center text-sm font-bold text-ink transition hover:border-brand hover:text-brand">Official Source</a>
            <div className="mt-2"><CopyLink slug={o.slug} /></div>
            <dl className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3"><dt className="text-muted">{k}</dt><dd className="text-right font-semibold capitalize">{v}</dd></div>
              ))}
            </dl>
            {o.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                {o.tags.map((t) => <span key={t} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-muted">#{t}</span>)}
              </div>
            )}
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 text-2xl font-bold">Similar Opportunities</h2>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{related.map((r) => <OpportunityCard key={r.slug} item={r} />)}</div>
        </section>
      )}
    </div>
  );
}