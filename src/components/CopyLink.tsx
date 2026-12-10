"use client";
import { useState } from "react";

export default function CopyLink({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    const url = `${window.location.origin}/opportunities/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <button onClick={copy} className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm font-bold text-ink transition hover:border-brand hover:text-brand">
      {copied ? "Link copied ✓" : "Copy share link"}
    </button>
  );
}