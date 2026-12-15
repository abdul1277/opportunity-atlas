import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About MultiOpportunities",
  description: "Learn about MultiOpportunities, a directory that helps people discover global education, career and youth opportunities.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <p className="text-sm font-bold uppercase tracking-widest text-brand">About us</p>
      <h1 className="text-4xl font-extrabold tracking-tight">Make global opportunities easier to discover.</h1>
      <p className="text-lg leading-relaxed text-muted">MultiOpportunities is an independent information directory for scholarships, internships, fellowships, exchanges, youth programmes, conferences, grants and other international opportunities.</p>
      <section className="space-y-3 rounded-2xl border border-line bg-surface p-6">
        <h2 className="text-xl font-bold">What we aim to provide</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted">
          <li>Clear summaries of eligibility, funding, costs and required documents.</li>
          <li>Application steps and links to the relevant official organiser.</li>
          <li>Search and filters that help visitors compare opportunities.</li>
          <li>Practical guides to help applicants prepare.</li>
        </ul>
      </section>
      <p className="leading-relaxed text-muted">MultiOpportunities is not a government agency, university, scholarship provider, visa authority or recruitment agency. We do not award funding or guarantee admission, employment, visas or selection. Always confirm current details directly with the official organiser before making a decision or paying a fee.</p>
      <p className="text-muted">Found an error or an outdated listing? Please use our <Link className="font-semibold text-brand hover:underline" href="/contact">contact and corrections page</Link>.</p>
    </article>
  );
}
