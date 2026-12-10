import Link from "next/link";
import { Opportunity } from "@/lib/types";
import { fundingLabels, fundingClasses, statusLabels, statusClasses, categoryAccent } from "@/lib/labels";
import { getStatus, formatDate } from "@/lib/status";
import Countdown from "./Countdown";

export default function OpportunityCard({ item }: { item: Opportunity }) {
  const status = getStatus(item);
  const accent = categoryAccent[item.category] ?? "#1d4ed8";
  return (
    <Link href={`/opportunities/${item.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ borderTopColor: accent }}>
      <div className="card-accent mb-4 w-12 transition-all duration-300 group-hover:w-20" style={{ background: accent }} />
      <div className="mb-3 flex flex-wrap gap-1.5">
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-ink">{item.category}</span>
        <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${fundingClasses[item.fundingType]}`}>{fundingLabels[item.fundingType]}</span>
        <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusClasses[status]}`}>{statusLabels[status]}</span>
      </div>
      <h3 className="text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brand">{item.title}</h3>
      <p className="mt-1 text-sm text-muted">{item.organization}</p>
      <p className="mt-1 text-sm font-semibold text-teal">{item.country} · {item.duration}</p>
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{item.summary}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
        <span className="text-xs text-muted">{item.deadlineAt || item.opensAt ? formatDate(status === "upcoming" ? item.opensAt : item.deadlineAt) : "Rolling"}</span>
        <Countdown item={item} compact />
      </div>
    </Link>
  );
}