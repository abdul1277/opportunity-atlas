import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Corrections",
  description: "Report an outdated opportunity, incorrect detail or website issue to MultiOpportunities.",
};

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <p className="text-sm font-bold uppercase tracking-widest text-brand">Help improve the directory</p>
      <h1 className="text-4xl font-extrabold tracking-tight">Contact & Corrections</h1>
      <p className="text-lg leading-relaxed text-muted">Spotted an expired deadline, incorrect eligibility detail, broken application link or technical issue? We welcome specific, evidence-based corrections.</p>
      <section className="rounded-2xl border border-line bg-surface p-6">
        <h2 className="text-xl font-bold">Submit a correction</h2>
        <p className="mt-2 leading-relaxed text-muted">Open a GitHub issue and include the opportunity page URL, the detail that needs correction, and a link to the official source confirming the update.</p>
        <a href="https://github.com/abdul1277/opportunity-atlas/issues/new" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-deep">Report an issue on GitHub ↗</a>
      </section>
      <p className="text-sm leading-relaxed text-muted">Please do not send passport scans, bank details, passwords or other sensitive personal information in a correction report. For application questions, contact the official programme organiser directly.</p>
    </article>
  );
}
