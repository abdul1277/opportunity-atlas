import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import { redirect } from "next/navigation";

const NAME = "oa_admin";

function token(): string | null {
  const p = process.env.ADMIN_PASSWORD;
  return p ? createHash("sha256").update(p).digest("hex") : null;
}

export async function isAdmin(): Promise<boolean> {
  const t = token();
  if (!t) return false;
  const c = await cookies();
  return c.get(NAME)?.value === t;
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function setSession(): Promise<void> {
  const t = token();
  if (!t) throw new Error("ADMIN_PASSWORD is not set in environment variables.");
  const c = await cookies();
  c.set(NAME, t, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearSession(): Promise<void> {
  const c = await cookies();
  c.delete(NAME);
}