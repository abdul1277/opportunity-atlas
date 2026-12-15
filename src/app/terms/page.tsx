import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the MultiOpportunities information directory.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <p className="text-sm font-bold uppercase tracking-widest text-brand">Legal</p>
      <h1 className="text-4xl font-extrabold tracking-tight">Terms of Use</h1>
      <p className="text-sm text-muted">Last updated: 13 December 2026</p>
      <p className="leading-relaxed text-muted">By using MultiOpportunities, you agree to use the website lawfully and responsibly. If you do not agree with these terms, please do not use the website.</p>
      <section className="space-y-2"><h2 className="text-xl font-bold">Information only — no guarantee</h2><p className="leading-relaxed text-muted">Content is provided for general information and educational guidance. It is not legal, immigration, financial, academic or professional advice. We do not guarantee that a listing is current, complete, accurate, available to your nationality or that an application will succeed.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Verify before applying</h2><p className="leading-relaxed text-muted">Deadlines, eligibility, funding, fees and application procedures can change. Check the official organiser's website and written instructions before applying, sharing documents or paying money. Never rely on a third-party summary alone.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Third-party links</h2><p className="leading-relaxed text-muted">Links are provided for convenience. MultiOpportunities does not own or control external websites, their content, security, services or decisions, and is not responsible for transactions or losses arising from their use.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Acceptable use</h2><p className="leading-relaxed text-muted">Do not attempt to disrupt, exploit, scrape in a harmful manner, gain unauthorised access to, or interfere with the website or its administration area. Do not use the website to distribute unlawful, deceptive or harmful material.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Content and changes</h2><p className="leading-relaxed text-muted">Website text, layout and branding are provided by MultiOpportunities unless otherwise credited. We may correct, update or remove content and revise these terms as the service changes.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Contact</h2><p className="leading-relaxed text-muted">For corrections or questions about these terms, use the <a className="font-semibold text-brand hover:underline" href="/contact">contact page</a>.</p></section>
    </article>
  );
}
