import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-5 py-4">
        <p className="text-lg font-extrabold">Opportunity<span className="text-teal">Atlas</span> <span className="ml-2 rounded-full bg-brand-deep px-3 py-1 text-xs font-bold text-white">Admin</span></p>
        <nav className="flex flex-wrap gap-4 text-sm font-semibold">
          <Link href="/admin" className="text-brand hover:underline">Dashboard</Link>
          <Link href="/admin/new" className="text-brand hover:underline">New opportunity</Link>
          <Link href="/" className="text-muted hover:underline">View site</Link>
        </nav>
      </div>
      {children}
    </div>
  );
}