import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-24 text-center">
      <p className="text-7xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold">This page could not be found</h1>
      <p className="mt-2 text-muted">The opportunity or page you are looking for does not exist yet.</p>
      <Link href="/opportunities" className="mt-8 inline-block rounded-xl bg-brand px-6 py-3 font-bold text-white hover:bg-brand-deep">Browse Opportunities</Link>
    </div>
  );
}