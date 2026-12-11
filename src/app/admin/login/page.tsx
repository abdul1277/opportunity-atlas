import { login } from "../actions";
import { isAdmin } from "@/lib/adminAuth";
import { redirect } from "next/navigation";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isAdmin()) redirect("/admin");
  const sp = await searchParams;
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-line bg-surface p-8 shadow-sm">
      <h1 className="text-2xl font-bold">Admin sign in</h1>
      <p className="mt-2 text-sm text-muted">Enter the admin password to manage opportunities.</p>
      {sp.error && <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-danger">Wrong password. Try again.</p>}
      <form action={login} className="mt-6 space-y-4">
        <input type="password" name="password" required placeholder="Admin password" className="w-full rounded-xl border border-line px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-blue-100" />
        <button type="submit" className="w-full rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-deep">Sign in</button>
      </form>
    </div>
  );
}