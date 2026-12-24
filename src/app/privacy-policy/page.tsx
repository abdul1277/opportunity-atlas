import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MultiOpportunities handles information when you use this website.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="prose-atlas mx-auto max-w-3xl space-y-6">
      <p className="text-sm font-bold uppercase tracking-widest text-brand">Legal</p>
      <h1 className="text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
      <p className="text-sm text-muted">Last updated: 13 December 2026</p>
      <p className="leading-relaxed text-muted">This policy explains the information practices for MultiOpportunities. We aim to collect only what is needed to operate and protect the website.</p>
      <section className="space-y-2"><h2 className="text-xl font-bold">Information you provide</h2><p className="leading-relaxed text-muted">The public website does not currently provide visitor accounts or an active newsletter subscription service. Do not submit passwords, identity documents, financial details or other sensitive personal information through public pages.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Technical information</h2><p className="leading-relaxed text-muted">Our hosting and security providers may process standard technical request information, such as IP address, browser details, requested URLs and timestamps, to deliver, maintain and protect the service. Their handling is also governed by their own privacy policies.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Analytics</h2><p className="leading-relaxed text-muted">We use Google Analytics 4 to understand how visitors use MultiOpportunities and to improve the website. Google Analytics may collect information such as pages viewed, interactions, approximate location, browser and device information, referral source, and online identifiers or cookies. Google processes this information on our behalf under its applicable terms and privacy policies. You can limit cookies through your browser settings and opt out of Google Analytics using the Google Analytics Opt-out Browser Add-on. For more information, see Google’s <a className="font-semibold text-brand hover:underline" href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Privacy Policy</a> and <a className="font-semibold text-brand hover:underline" href="https://support.google.com/analytics/answer/6004245" target="_blank" rel="noreferrer">Google Analytics information</a>.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Administrator access</h2><p className="leading-relaxed text-muted">The private administration area uses a necessary, HTTP-only session cookie after an administrator signs in. It is used to protect administrative functions and is not a public visitor account.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Database and service providers</h2><p className="leading-relaxed text-muted">Opportunity listings may be served from a hosted database when the site is configured to use one. Hosting and database providers process information under their respective terms and privacy policies. We do not sell personal information.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">External websites</h2><p className="leading-relaxed text-muted">Opportunity pages may link to universities, governments, employers and other third parties. When you follow those links, their privacy policies and terms apply. We do not control their websites.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Children</h2><p className="leading-relaxed text-muted">The website is an information directory, not a service designed to collect personal information from children. A programme's own age and consent requirements must be checked with its organiser.</p></section>
      <section className="space-y-2"><h2 className="text-xl font-bold">Changes and contact</h2><p className="leading-relaxed text-muted">We may update this policy when the website or its data practices change. For privacy questions or corrections, visit the <a className="font-semibold text-brand hover:underline" href="/contact">contact page</a>.</p></section>
    </article>
  );
}
