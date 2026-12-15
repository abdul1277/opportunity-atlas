import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Editorial & Verification Policy",
  description: "How MultiOpportunities researches, labels, updates and corrects opportunity listings.",
};

export default function EditorialPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <p className="text-sm font-bold uppercase tracking-widest text-brand">Transparency</p>
      <h1 className="text-4xl font-extrabold tracking-tight">Editorial & Verification Policy</h1>
      <p className="leading-relaxed text-muted">MultiOpportunities aims to make opportunity information easier to compare while directing applicants to the official source for final decisions.</p>
      <section className="space-y-2"><h2 className="text-xl font-bold">Sources</h2><p className="leading-relaxed text-muted">The organiser's own website, official application portal and official programme announcements should be treated as the primary sources. Third-party summaries are not a substitute for organiser guidance.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Verification and dates</h2><p className="leading-relaxed text-muted">A listing should only be described as verified after its official source and material details have been checked. Dates may be indicative where a new cycle has not been announced. A previous cycle's deadline must not be presented as a confirmed current deadline.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Funding labels</h2><p className="leading-relaxed text-muted">Funding labels are summaries, not guarantees. Applicants should review the organiser's terms to understand what is covered, what is capped or reimbursed, and which expenses remain their responsibility.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Corrections and updates</h2><p className="leading-relaxed text-muted">We welcome reports of outdated, incomplete or incorrect information. Include the listing URL and an official source so the information can be reviewed. See our <a href="/contact" className="font-semibold text-brand hover:underline">contact page</a>.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Independence</h2><p className="leading-relaxed text-muted">MultiOpportunities is an independent directory and is not affiliated with or endorsed by the organisations whose programmes may appear on the website.</p></section>
    </article>
  );
}
