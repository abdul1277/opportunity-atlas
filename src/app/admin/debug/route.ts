import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const p = process.env.ADMIN_PASSWORD ?? "";
  const k = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  return NextResponse.json({
    hasAdminPassword: p.length > 0,
    adminPasswordLength: p.length,
    hasServiceKey: k.length > 0,
    serviceKeyLength: k.length,
    vercelEnv: process.env.VERCEL_ENV ?? "local",
  });
}