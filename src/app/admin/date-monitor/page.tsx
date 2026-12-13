import { requireAdmin } from "@/lib/adminAuth";
import { requireAdminDb } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

const labels: Record<string, string> = {
  updated: "Date updated",
  unchanged: "Dates confirmed",
  no_structured_dates: "No machine-readable dates",
  needs_review: "Needs review",
  check_failed: "Check failed",
  pending: "Not checked yet",
};

export default async function DateMonitorPage() {
  await requireAdmin();
  const db = requireAdminDb();
  const { data, error } = await db
    .from("opportunity_date_monitoring")
    .select("slug,source_url,last_checked_at,last_http_status,result,note")
    .order("last_checked_at", { ascending: false, nullsFirst: true });
  if (error) {
    return <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-danger">
      Date monitor table is not ready. Run the SQL migration in <code>supabase/migrations/202612130001_automatic_date_monitoring.sql</code> in Supabase SQL Editor.
    </div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Automatic date monitor</h1>
        <p className="mt-2 text-sm text-muted">The scheduled monitor checks up to 8 listings each day. Dates change only when explicit application-date metadata is found on the source page.</p>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-line bg-paper text-xs uppercase tracking-wide text-muted">
            <tr><th className="px-4 py-3">Opportunity</th><th className="px-4 py-3">Result</th><th className="px-4 py-3">Last checked</th><th className="px-4 py-3">HTTP</th><th className="px-4 py-3">Details</th></tr>
          </thead>
          <tbody>
            {(data ?? []).map((row: any) => (
              <tr key={row.slug} className="border-b border-line last:border-0 align-top">
                <td className="px-4 py-3 font-semibold">{row.slug}</td>
                <td className="px-4 py-3">{labels[row.result] ?? row.result}</td>
                <td className="px-4 py-3 text-muted">{row.last_checked_at ? new Date(row.last_checked_at).toLocaleString("en", { timeZone: "UTC", dateStyle: "medium", timeStyle: "short" }) + " UTC" : "—"}</td>
                <td className="px-4 py-3 text-muted">{row.last_http_status ?? "—"}</td>
                <td className="max-w-md px-4 py-3 text-muted">{row.note ?? "—"}{row.source_url && <a className="mt-1 block break-all text-brand underline" href={row.source_url} target="_blank" rel="noreferrer">Open source</a>}</td>
              </tr>
            ))}
            {(!data || data.length === 0) && <tr><td colSpan={5} className="px-4 py-8 text-center text-muted">No checks recorded yet. The scheduled job will add records after it runs.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
