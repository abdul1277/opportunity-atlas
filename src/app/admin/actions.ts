"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import { requireAdmin, setSession, clearSession } from "@/lib/adminAuth";
import { requireAdminDb } from "@/lib/supabaseAdmin";
import { opportunities as seed } from "@/data/opportunities";
import { toRow, slugify, lines, commas } from "@/lib/mapping";
import { Opportunity } from "@/lib/types";

function str(fd: FormData, k: string): string {
  return String(fd.get(k) ?? "").trim();
}

function iso(fd: FormData, k: string): string | null {
  const v = str(fd, k);
  if (!v) return null;
  const d = new Date(v);
  return isNaN(d.getTime()) ? null : d.toISOString();
}

function refresh(slug?: string) {
  revalidatePath("/");
  revalidatePath("/opportunities");
  revalidatePath("/upcoming");
  revalidatePath("/countries");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin");
  if (slug) revalidatePath(`/opportunities/${slug}`);
}

export async function login(fd: FormData) {
  const pass = str(fd, "password");
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || pass !== expected) redirect("/admin/login?error=1");
  await setSession();
  redirect("/admin");
}

export async function logout() {
  await clearSession();
  redirect("/admin/login");
}

export async function importCatalog() {
  await requireAdmin();
  const db = requireAdminDb();
  const { error } = await db.from("opportunities").upsert(seed.map(toRow), { onConflict: "slug" });
  if (error) throw new Error(error.message);
  refresh();
  redirect("/admin");
}

export async function saveOpportunity(fd: FormData) {
  await requireAdmin();
  const db = requireAdminDb();

  const title = str(fd, "title");
  if (!title) redirect("/admin?error=title");
  const slug = slugify(str(fd, "slug") || title);

  const existing = await db.from("opportunities").select("id").eq("slug", slug).maybeSingle();
  const id = existing.data?.id ?? randomUUID();

  const item: Opportunity = {
    id,
    title,
    slug,
    category: str(fd, "category") || "Scholarship",
    country: str(fd, "country") || "Global",
    region: str(fd, "region") || "Global",
    organization: str(fd, "organization"),
    hostType: str(fd, "hostType") || "Organization",
    fundingType: (str(fd, "fundingType") || "unknown") as Opportunity["fundingType"],
    summary: str(fd, "summary"),
    description: str(fd, "description"),
    benefits: lines(str(fd, "benefits")),
    coverage: commas(str(fd, "coverage")),
    costs: lines(str(fd, "costs")),
    eligibility: {
      nationality: str(fd, "nationality") || "Open to all nationalities",
      age: str(fd, "age") || "No age limit stated",
      education: commas(str(fd, "education")) .length ? commas(str(fd, "education")) : ["Any"],
      field: str(fd, "field") || "Any field",
      experience: str(fd, "experience") || "Not required",
      language: str(fd, "language") || "English",
      other: lines(str(fd, "other")),
    },
    documents: lines(str(fd, "documents")),
    steps: lines(str(fd, "steps")),
    tips: lines(str(fd, "tips")),
    officialUrl: str(fd, "officialUrl"),
    applyUrl: str(fd, "applyUrl") || str(fd, "officialUrl"),
    opensAt: iso(fd, "opensAt"),
    deadlineAt: iso(fd, "deadlineAt"),
    timezone: "UTC",
    dateNote: str(fd, "dateNote") || "Indicative cycle dates. Always confirm on the official website.",
    duration: str(fd, "duration") || "Varies",
    mode: (str(fd, "mode") || "onsite") as Opportunity["mode"],
    featured: fd.get("featured") === "on",
    verifiedAt: new Date().toISOString().slice(0, 10),
    tags: commas(str(fd, "tags")),
  };

  const { error } = await db.from("opportunities").upsert(toRow(item), { onConflict: "slug" });
  if (error) throw new Error(error.message);
  refresh(slug);
  redirect("/admin");
}

export async function deleteOpportunity(fd: FormData) {
  await requireAdmin();
  const db = requireAdminDb();
  const slug = str(fd, "slug");
  const { error } = await db.from("opportunities").delete().eq("slug", slug);
  if (error) throw new Error(error.message);
  refresh(slug);
  redirect("/admin");
}