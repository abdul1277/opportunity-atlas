import Link from "next/link";
import { requireAdmin } from "@/lib/adminAuth";
import { requireAdminDb } from "@/lib/supabaseAdmin";
import { opportunities as seed } from "@/data/opportunities";
import { getStatus, formatDate } from "@/lib/status";
import { statusLabels, statusClasses } from "@/lib/labels";
import { importCatalog, importNewOpportunities, importFifteenNewOpportunities, deleteOpportunity, logout } from "./actions";
import { Opportunity } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function Admin({ searchParams }: { searchParams: Promise<{ error?: string; importError?: string; imported?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const problem = sp.importError || sp.error;
  const imported = sp.imported;
  const db = requireAdminDb();
  const { data, error } = await db.from("opportunities").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  const rows = (data ?? []) as unknown as Opportunity[];

  return (
    <div className="space-y-6">
      {imported && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-semibold text-success">
          {imported} new opportunity listings have been added. Existing listings were left unchanged.
        </div>
      )}
      {problem && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm font-semibold text-danger">
          {problem}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Opportunities dashboard</h1>
          <p className="mt-1 text-sm text-muted">{rows.length} in database · {seed.length} in built-in catalog</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/new" className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-deep">+ New opportunity</Link>
          <form action={importNewOpportunities}>
            <button className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-bold text-ink hover:border-brand hover:text-brand">Import previous 10 listings</button>
          </form>
          <form action={importFifteenNewOpportunities}>
            <button className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-bold text-ink hover:border-teal hover:text-teal">Import 15 new listings</button>
          </form>
          <form action={importCatalog}>
            <button className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-bold text-ink hover:border-teal hover:text-teal">Import built-in catalog</button>
          </form>
          <form action={logout}>
            <button className="rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-bold text-muted hover:border-danger hover:text-danger">Sign out</button>
          </form>
        </div>
      </div>

      {rows.length === 0 && (
        <div className="rounded-2xl border border-dashed border-line bg-surface p-10 text-center">
          <p className="font-bold text-ink">Database is empty</p>
          <p className="mt-2 text-sm text-muted">Click <strong>Import built-in catalog</strong> to load the {seed.length} starter programs into the database, then edit or delete them freely.</p>
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-line bg-paper text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Country</th>
              <th className="px-4 py-3">Deadline</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const st = getStatus(r);
              return (
                <tr key={r.slug} className="border-b border-line last:border-0 hover:bg-paper">
                  <td className="px-4 py-3 font-semibold text-ink">{r.title}{r.featured && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-warning">Featured</span>}</td>
                  <td className="px-4 py-3 text-muted">{r.category}</td>
                  <td className="px-4 py-3 text-muted">{r.country}</td>
                  <td className="px-4 py-3 text-muted">{formatDate(r.deadlineAt)}</td>
                  <td className="px-4 py-3"><span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusClasses[st]}`}>{statusLabels[st]}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Link href={`/admin/edit/${r.slug}`} className="rounded-lg border border-line px-3 py-1.5 text-xs font-bold text-brand hover:border-brand">Edit</Link>
                      <form action={deleteOpportunity}>
                        <input type="hidden" name="slug" value={r.slug} />
                        <button className="rounded-lg border border-line px-3 py-1.5 text-xs font-bold text-danger hover:border-danger">Delete</button>
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-muted">No database rows yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}