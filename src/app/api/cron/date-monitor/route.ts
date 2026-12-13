import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminDb } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

type CandidateDates = { opensAt?: string; deadlineAt?: string; ambiguous: boolean };

function normalizeDate(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.trim()) return undefined;
  const parsed = new Date(value.trim());
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString();
}

function collectStructuredDates(value: unknown, found: Record<string, Set<string>>) {
  if (Array.isArray(value)) {
    for (const item of value) collectStructuredDates(item, found);
    return;
  }
  if (!value || typeof value !== "object") return;
  const obj = value as Record<string, unknown>;
  for (const [key, raw] of Object.entries(obj)) {
    const normalizedKey = key.toLowerCase().replace(/[_-]/g, "");
    const target =
      normalizedKey === "applicationstartdate" ? "opensAt" :
      ["applicationdeadline", "applicationenddate", "applicationduedate"].includes(normalizedKey) ? "deadlineAt" :
      null;
    if (target) {
      const rawValue = typeof raw === "object" && raw !== null && "@value" in raw
        ? (raw as Record<string, unknown>)["@value"]
        : raw;
      const date = normalizeDate(rawValue);
      if (date) found[target].add(date);
      else if (rawValue) found.ambiguous.add(String(rawValue));
    }
    if (raw && typeof raw === "object") collectStructuredDates(raw, found);
  }
}

function extractDates(html: string): CandidateDates {
  const found = {
    opensAt: new Set<string>(),
    deadlineAt: new Set<string>(),
    ambiguous: new Set<string>(),
  };
  const scripts = html.matchAll(/<script\\b[^>]*type=["']application\\/ld\\+json["'][^>]*>([\\s\\S]*?)<\\/script>/gi);
  for (const match of scripts) {
    try { collectStructuredDates(JSON.parse(match[1]), found); } catch { /* Ignore malformed JSON-LD. */ }
  }
  const metas = html.matchAll(/<meta\\b[^>]*(?:name|property)=["']([^"']+)["'][^>]*content=["']([^"']+)["'][^>]*>/gi);
  for (const match of metas) {
    const key = match[1].toLowerCase().replace(/[_-]/g, "");
    const target = key.includes("applicationstartdate") ? "opensAt" :
      ["applicationdeadline", "applicationenddate", "applicationduedate"].some((part) => key.includes(part)) ? "deadlineAt" : null;
    if (target) {
      const date = normalizeDate(match[2]);
      if (date) found[target].add(date);
      else found.ambiguous.add(match[2]);
    }
  }
  const opens = [...found.opensAt];
  const deadlines = [...found.deadlineAt];
  return {
    opensAt: opens.length === 1 ? opens[0] : undefined,
    deadlineAt: deadlines.length === 1 ? deadlines[0] : undefined,
    ambiguous: found.ambiguous.size > 0 || opens.length > 1 || deadlines.length > 1,
  };
}

function sameDate(a: string | null, b: string | undefined) {
  if (!b) return true;
  if (!a) return false;
  return new Date(a).getTime() === new Date(b).getTime();
}

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const authorization = request.headers.get("authorization");
  if (!secret || authorization !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = requireAdminDb();
    const [{ data: opportunities, error: opportunitiesError }, { data: monitorRows, error: monitorError }] = await Promise.all([
      db.from("opportunities").select("id,slug,official_url,apply_url,opens_at,deadline_at"),
      db.from("opportunity_date_monitoring").select("slug,last_checked_at"),
    ]);
    if (opportunitiesError) throw opportunitiesError;
    if (monitorError) throw monitorError;

    const checked = new Map((monitorRows ?? []).map((row: { slug: string; last_checked_at: string | null }) => [row.slug, row.last_checked_at]));
    const batch = (opportunities ?? [])
      .filter((item: { official_url?: string; apply_url?: string }) => /^https:\/\//i.test(item.apply_url || item.official_url || ""))
      .sort((a: { slug: string }, b: { slug: string }) => {
        const aTime = checked.get(a.slug) ? new Date(checked.get(a.slug) as string).getTime() : 0;
        const bTime = checked.get(b.slug) ? new Date(checked.get(b.slug) as string).getTime() : 0;
        return aTime - bTime;
      })
      .slice(0, 8);

    const results = await Promise.all(batch.map(async (item: {
      id: string; slug: string; official_url: string; apply_url: string;
      opens_at: string | null; deadline_at: string | null;
    }) => {
      const sourceUrl = item.apply_url || item.official_url;
      const now = new Date().toISOString();
      let status = "no_structured_dates";
      let note = "Page checked. No explicit machine-readable application dates were published; saved dates were left unchanged.";
      let pageHash: string | null = null;
      let httpStatus: number | null = null;
      let opensAt = item.opens_at;
      let deadlineAt = item.deadline_at;

      try {
        const response = await fetch(sourceUrl, {
          headers: { "User-Agent": "OpportunityAtlasDateMonitor/1.0 (+https://opportunity-atlas-hub.vercel.app)" },
          signal: AbortSignal.timeout(8000),
          redirect: "follow",
        });
        httpStatus = response.status;
        if (!response.ok) throw new Error(`Source returned HTTP ${response.status}`);
        const html = await response.text();
        pageHash = createHash("sha256").update(html).digest("hex");
        const extracted = extractDates(html);
        if (extracted.ambiguous) {
          status = "needs_review";
          note = "Multiple or invalid structured date values were found. Saved dates were not changed.";
        } else if (extracted.opensAt || extracted.deadlineAt) {
          const changed = !sameDate(item.opens_at, extracted.opensAt) || !sameDate(item.deadline_at, extracted.deadlineAt);
          if (changed) {
            const update: Record<string, string> = { verified_at: now.slice(0, 10) };
            if (extracted.opensAt) { update.opens_at = extracted.opensAt; opensAt = extracted.opensAt; }
            if (extracted.deadlineAt) { update.deadline_at = extracted.deadlineAt; deadlineAt = extracted.deadlineAt; }
            const { error } = await db.from("opportunities").update(update).eq("slug", item.slug);
            if (error) throw error;
            status = "updated";
            note = "Explicit application dates were found in official structured metadata and the changed fields were updated.";
          } else {
            status = "unchanged";
            note = "Official structured application dates match the saved dates.";
          }
        }
      } catch (error) {
        status = "check_failed";
        note = error instanceof Error ? error.message.slice(0, 500) : "Source check failed.";
      }

      const { error: saveError } = await db.from("opportunity_date_monitoring").upsert({
        slug: item.slug,
        source_url: sourceUrl,
        last_checked_at: now,
        last_http_status: httpStatus,
        source_hash: pageHash,
        result: status,
        extracted_opens_at: status === "updated" || status === "unchanged" ? opensAt : null,
        extracted_deadline_at: status === "updated" || status === "unchanged" ? deadlineAt : null,
        note,
        updated_at: now,
      }, { onConflict: "slug" });
      if (saveError) throw saveError;
      return { slug: item.slug, status, note };
    }));

    return NextResponse.json({
      success: true,
      checked: results.length,
      total: opportunities?.length ?? 0,
      note: "Eight least-recently-checked listings are processed per daily run. Only explicit structured application-date fields can change saved dates.",
      results,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Date monitor failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
