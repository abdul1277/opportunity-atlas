"use client";
import { useEffect, useState } from "react";

export default function DocumentChecklist({ slug, documents }: { slug: string; documents: string[] }) {
  const key = `oa-docs-${slug}`;
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setDone(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, [key]);

  function toggle(doc: string) {
    setDone((prev) => {
      const next = prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc];
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      return next;
    });
  }

  const pct = documents.length ? Math.round((done.filter((d) => documents.includes(d)).length / documents.length) * 100) : 0;

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-gradient-to-r from-brand to-teal transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-sm font-bold text-ink">{ready ? pct : 0}% ready</span>
      </div>
      <ul className="space-y-2">
        {documents.map((d) => {
          const checked = done.includes(d);
          return (
            <li key={d}>
              <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${checked ? "border-emerald-200 bg-emerald-50" : "border-line bg-surface hover:border-brand"}`}>
                <input type="checkbox" checked={checked} onChange={() => toggle(d)} className="mt-0.5 h-4 w-4 accent-[#15803d]" />
                <span className={`text-sm ${checked ? "text-success line-through" : "text-ink"}`}>{d}</span>
              </label>
            </li>
          );
        })}
      </ul>
      {documents.length === 0 && <p className="text-sm text-muted">Check the official website for the document list.</p>}
    </div>
  );
}