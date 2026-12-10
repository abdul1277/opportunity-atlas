"use client";
import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "success">("idle");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setState("error"); return; }
    try { localStorage.setItem("oa-subscriber", email.trim()); } catch {}
    setState("success");
  }
  if (state === "success") {
    return (
      <div role="status" className="flex flex-wrap items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4">
        <span className="text-sm font-bold text-success">You are subscribed as {email}.</span>
        <button onClick={() => { setState("idle"); setEmail(""); }} className="text-sm font-semibold text-brand hover:underline">Use another email</button>
      </div>
    );
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
      <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} placeholder="you@example.com" aria-label="Email address" className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-blue-100" />
      <button type="submit" className="rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-deep">Subscribe</button>
      {state === "error" && <p role="alert" className="text-sm font-semibold text-danger sm:self-center">Enter a valid email address.</p>}
    </form>
  );
}