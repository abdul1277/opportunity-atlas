"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin, setSession, clearSession } from "@/lib/adminAuth";
import { requireAdminDb } from "@/lib/supabaseAdmin";
import { opportunities as seed } from "@/data/opportunities";
import { toRow, slugify, lines, commas } from "@/lib/mapping";
import { Opportunity } from "@/lib/types";
import { createHash, timingSafeEqual } from "node:crypto";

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
  const expected = process.env.ADMIN_PASSWORD ?? "";
  const suppliedHash = createHash("sha256").update(pass).digest();
  const expectedHash = createHash("sha256").update(expected).digest();
  const valid = Boolean(expected) && timingSafeEqual(suppliedHash, expectedHash);
  if (!valid) redirect("/admin/login?error=1");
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

  // Postgres cannot update the same conflict target twice in one INSERT.
  // The built-in seed currently contains a repeated slug, so collapse the
  // catalog to one row per slug before sending the upsert.
  const uniqueRows = Array.from(
    new Map(seed.map((item) => [item.slug, toRow(item)])).values()
  );

  const { error } = await db
    .from("opportunities")
    .upsert(uniqueRows, { onConflict: "slug" });
  if (error) redirect(`/admin?importError=${encodeURIComponent(error.message)}`);
  refresh();
  redirect("/admin");
}

export async function importNewOpportunities() {
  await requireAdmin();
  const db = requireAdminDb();
  const newSlugs = [
    "ista-fully-funded-phd-program-2027",
    "joint-japan-world-bank-graduate-scholarship-2027-window-1",
    "erasmus-mundus-m3ep-joint-master-scholarship-2027",
    "mozilla-foundation-fellowship-2027-2028",
    "university-tokyo-utrip-summer-research-internship-2027",
    "oist-research-internship-fall-2027",
    "bio-global-south-conference-travel-grant-2027",
    "itu-secretary-generals-youth-advisory-board-2027",
    "global-youth-climate-summit-2027-hong-kong-online",
    "global-youth-impact-summit-paris-2027",
  ];
  const additions = seed.filter((item) => newSlugs.includes(item.slug));
  const { error } = await db
    .from("opportunities")
    .upsert(additions.map(toRow), { onConflict: "slug", ignoreDuplicates: true });
  if (error) redirect(`/admin?importError=${encodeURIComponent(error.message)}`);
  refresh();
  redirect(`/admin?imported=${additions.length}`);
}

export async function saveOpportunity(fd: FormData) {
  await requireAdmin();
  const db = requireAdminDb();

  const title = str(fd, "title");
  if (!title) redirect("/admin?error=Title+is+required");
  const slug = slugify(str(fd, "slug") || title);
  const officialUrl = str(fd, "officialUrl");
  const applyUrl = str(fd, "applyUrl") || officialUrl;
  if (!/^https:\/\//i.test(officialUrl) || !/^https:\/\//i.test(applyUrl)) {
    redirect("/admin?error=Official+and+application+links+must+use+HTTPS");
  }

  const item: Opportunity = {
    id: "",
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
      education: commas(str(fd, "education")).length ? commas(str(fd, "education")) : ["Any"],
      field: str(fd, "field") || "Any field",
      experience: str(fd, "experience") || "Not required",
      language: str(fd, "language") || "English",
      other: lines(str(fd, "other")),
    },
    documents: lines(str(fd, "documents")),
    steps: lines(str(fd, "steps")),
    tips: lines(str(fd, "tips")),
    officialUrl,
    applyUrl,
    opensAt: iso(fd, "opensAt"),
    deadlineAt: iso(fd, "deadlineAt"),
    timezone: "UTC",
    dateNote: str(fd, "dateNote") || "Indicative cycle dates. Always confirm on the official website.",
    duration: str(fd, "duration") || "Varies",
    mode: (str(fd, "mode") || "onsite") as Opportunity["mode"],
    featured: fd.get("featured") === "on",
    // Do not mark a listing verified merely because it was saved.
    verifiedAt: "",
    tags: commas(str(fd, "tags")),
  };

  const { error } = await db.from("opportunities").upsert(toRow(item), { onConflict: "slug" });
  if (error) redirect(`/admin?error=${encodeURIComponent(error.message)}`);
  refresh(slug);
  redirect("/admin");
}

export async function deleteOpportunity(fd: FormData) {
  await requireAdmin();
  const db = requireAdminDb();
  const slug = str(fd, "slug");
  const { error } = await db.from("opportunities").delete().eq("slug", slug);
  if (error) redirect(`/admin?error=${encodeURIComponent(error.message)}`);
  refresh(slug);
  redirect("/admin");
}
export async function importFifteenNewOpportunities() {
  await requireAdmin();
  const db = requireAdminDb();
  const newSlugs = [
    "mopga-2027-visiting-fellowship-france",
    "unesco-china-great-wall-fellowships-2027-2028",
    "unccd-land-heroes-2027-third-cohort",
    "branco-weiss-fellowship-society-in-science-2027",
    "jacobs-cifar-research-fellowship-2028-2030",
    "14th-heidelberg-laureate-forum-young-researchers-2027",
    "world-press-institute-fellowship-2027",
    "cern-summer-student-programme-2027",
    "cern-openlab-summer-student-programme-2027",
    "cern-short-term-internship-2027-information-technologies",
    "cern-short-term-internship-2027-administration",
    "erasmus-mundus-euroculture-joint-master-scholarship-2027-2029",
    "erasmus-mundus-gem-joint-master-scholarship-2027-2029",
    "university-helsinki-masters-scholarships-2027",
    "unesco-equatorial-guinea-young-women-scientists-fellowship-2027",
  ];
  const additions = seed.filter((item) => newSlugs.includes(item.slug));
  const { error } = await db
    .from("opportunities")
    .upsert(additions.map(toRow), { onConflict: "slug", ignoreDuplicates: true });
  if (error) redirect(`/admin?importError=${encodeURIComponent(error.message)}`);
  refresh();
  redirect(`/admin?imported=${additions.length}`);
}
