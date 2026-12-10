"use client";
import { useEffect, useState } from "react";
import { Opportunity } from "@/lib/types";
import { getStatus, daysUntil } from "@/lib/status";

export default function Countdown({ item, compact = false }: { item: Opportunity; compact?: boolean }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(id);
  }, []);

  const status = getStatus(item, now);
  if (status === "rolling") return <span className={`font-semibold text-magenta ${compact ? "text-xs" : "text-sm"}`}>Open all year</span>;
  if (status === "closed") return <span className={`font-semibold text-danger ${compact ? "text-xs" : "text-sm"}`}>Applications closed</span>;

  const target = status === "upcoming" ? item.opensAt : item.deadlineAt;
  const days = daysUntil(target, now);
  const label = status === "upcoming" ? "Opens in" : "Closes in";
  const tone = status === "closing_soon" ? "text-warning" : status === "upcoming" ? "text-brand-deep" : "text-success";
  return <span className={`font-bold ${tone} ${compact ? "text-xs" : "text-sm"}`}>{label} {days} day{days === 1 ? "" : "s"}</span>;
}