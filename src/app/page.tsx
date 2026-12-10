import Link from "next/link";
import { getOpportunities } from "@/lib/db";
import { CATEGORIES, categoryAccent, categoryBlurb } from "@/lib/labels";
import { getStatus, formatDate } from "@/lib/status";
import OpportunityCard from "@/components/OpportunityCard";
import NewsletterForm from "@/components/NewsletterForm";
import Reveal from "@/components/Reveal";
import Countdown from "@/components/Countdown";

export default async function Home() {
  const all = await getOpportunities();
  const featured = all.filter((o) => o.featured).slice(0, 3);
  const closing = all.filter((o) => getStatus(o) === "closing_soon").slice(0, 3);
  const upcoming = all.filter((o) => getStatus(o) === "upcoming" && o.opensAt).sort((a, b) => Date.parse(a.opensAt!) - Date.parse(b.opensAt!)).slice(0, 4);
  const funded = all.filter((o) => o.fundingType === "fully_funded").length;
  const countries = new Set(all.map((o) => o.country)).size;

  return (
    <div className="space-y-20">
      <section className="hero-mesh grain relative overflow-hidden rounded-3xl px-6 py-16 text-center text-white shadow-2xl md:py-24">
        <div className="blob drift left-[-6rem] top-[-4rem] h-72 w-72 bg-fuchsia-500/40" />
        <div className="blob drift right-[-4rem] bottom-[-5rem] h-80 w-80 bg-amber-400/30" style={{ animationDelay: "2.5s" }} />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="rise mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />{all.length} live opportunities
          </p>
          <h1 className="rise text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl" style={{ animationDelay: "120ms" }}>
            Find Global Opportunities<br /><span className="bg-gradient-to-r from-amber-200 via-white to-teal-200 bg-clip-text text-transparent sheen">with Clear Guidance</span>
          </h1>
          <p className="rise mx-auto mt-6 max-w-2xl text-lg text-blue-100" style={{ animationDelay: "240ms" }}>
            Scholarships, internships, fellowships, sponsored visas, summits, conferences, youth, exchange and travel programs — each with eligibility, funding, documents, deadlines and a step-by-step path to apply.
          </p>
          <div className="rise mt-9 flex flex-col justify-center gap-3 sm:flex-row" style={{ animationDelay: "360ms" }}>
            <Link href="/opportunities" className="rounded-xl bg-white px-8 py-4 text-base font-bold text-brand shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50">Explore Opportunities</Link>
            <Link href="/opportunities?funding=fully_funded" className="rounded-xl border-2 border-white/50 px-8 py-4 text-base font-bold text-white transition hover:bg-white/10">Fully Funded Only</Link>
          </div>
          <div className="rise mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4" style={{ animationDelay: "480ms" }}>
            {[{ n: all.length, l: "Programs" }, { n: funded, l: "Fully funded" }, { n: countries, l: "Destinations" }, { n: CATEGORIES.length, l: "Categories" }].map((s, i) => (
              <div key={s.l} className="drift rounded-2xl border border-white/15 bg-white/10 p-4" style={{ animationDelay: `${i * 1.2}s` }}>
                <p className="text-3xl font-extrabold">{s.n}</p>
                <p className="mt-1 text-[11px] uppercase tracking-wide text-blue-100">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-3xl font-bold">Browse by Category</h2>
            <p className="mt-2 text-muted">Twelve opportunity types, all in one place.</p>
          </div>
          <Link href="/opportunities" className="font-semibold text-brand hover:underline">View all →</Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((c) => {
            const count = all.filter((o) => o.category === c).length;
            return (
              <Link key={c} href={`/opportunities?category=${encodeURIComponent(c)}`} className="group rounded-2xl border border-line bg-surface p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="card-accent mb-3 block w-10 transition-all group-hover:w-16" style={{ background: categoryAccent[c] }} />
                <p className="font-bold text-ink">{c}</p>
                <p className="mt-1 text-xs text-muted">{categoryBlurb[c]}</p>
                <p className="mt-3 text-sm font-bold" style={{ color: categoryAccent[c] }}>{count} program{count === 1 ? "" : "s"}</p>
              </Link>
            );
          })}
        </div>
      </Reveal>

      <Reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="text-3xl font-bold">Featured Opportunities</h2><p className="mt-2 text-muted">High-value programs open to international applicants.</p></div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{featured.map((o) => <OpportunityCard key={o.slug} item={o} />)}</div>
      </Reveal>

      {closing.length > 0 && (
        <Reveal>
          <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6 md:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div><h2 className="text-2xl font-bold text-warning">Closing Soon</h2><p className="mt-1 text-sm text-muted">These deadlines are within three weeks.</p></div>
              <Link href="/opportunities?status=closing_soon" className="rounded-lg border border-amber-300 px-4 py-2 text-sm font-bold text-warning hover:bg-amber-100">See all</Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {closing.map((o) => (
                <Link key={o.slug} href={`/opportunities/${o.slug}`} className="rounded-2xl border border-amber-200 bg-surface p-5 transition hover:-translate-y-1 hover:shadow-lg">
                  <p className="text-xs font-bold uppercase tracking-wide text-warning">{o.category}</p>
                  <p className="mt-2 font-bold text-ink">{o.title}</p>
                  <p className="mt-1 text-sm text-muted">{formatDate(o.deadlineAt)}</p>
                  <div className="mt-3"><Countdown item={o} /></div>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      )}

      {upcoming.length > 0 && (
        <Reveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div><h2 className="text-3xl font-bold">Opening Next</h2><p className="mt-2 text-muted">Prepare your documents before applications open.</p></div>
            <Link href="/upcoming" className="font-semibold text-brand hover:underline">Full calendar →</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {upcoming.map((o) => (
              <Link key={o.slug} href={`/opportunities/${o.slug}`} className="rounded-2xl border border-indigo-200 bg-surface p-5 transition hover:-translate-y-1 hover:shadow-lg">
                <p className="text-xs font-bold uppercase tracking-wide text-brand-deep">Opens {formatDate(o.opensAt)}</p>
                <p className="mt-2 font-bold text-ink">{o.title}</p>
                <p className="mt-1 text-sm text-muted">{o.country}</p>
                <div className="mt-3"><Countdown item={o} /></div>
              </Link>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="panel-mesh grain relative overflow-hidden rounded-3xl p-8 text-white lg:col-span-2">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold">Get New Opportunities Weekly</h2>
              <p className="mb-6 mt-2 text-blue-100">One email with new programs, closing deadlines and application tips.</p>
              <NewsletterForm />
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-surface p-8">
            <h2 className="text-2xl font-bold">Application Guides</h2>
            <p className="mt-2 text-sm text-muted">Learn the process before you apply.</p>
            <ul className="mt-5 space-y-3 text-sm font-semibold">
              <li><Link href="/guides" className="text-brand hover:underline">How to apply for scholarships →</Link></li>
              <li><Link href="/guides" className="text-brand hover:underline">Student visa document checklist →</Link></li>
              <li><Link href="/guides" className="text-brand hover:underline">Writing a motivation letter →</Link></li>
              <li><Link href="/guides" className="text-brand hover:underline">Finding visa-sponsored jobs →</Link></li>
            </ul>
          </div>
        </div>
      </Reveal>
    </div>
  );
}