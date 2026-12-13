import Link from "next/link";

export default function NewsletterForm() {
  return (
    <div className="rounded-xl border border-white/20 bg-white/10 px-5 py-4">
      <p className="text-sm font-semibold text-white">Email subscriptions are not available yet.</p>
      <p className="mt-1 text-sm text-blue-100">Explore the latest listings and upcoming application windows directly on OpportunityAtlas.</p>
      <Link href="/opportunities" className="mt-3 inline-flex rounded-lg bg-white px-4 py-2 text-sm font-bold text-brand transition hover:bg-blue-50">Browse opportunities</Link>
    </div>
  );
}