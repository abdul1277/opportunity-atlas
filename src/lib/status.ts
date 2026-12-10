import { Opportunity, OppStatus } from "./types";

const DAY = 86400000;

export function getStatus(o: Opportunity, now: number = Date.now()): OppStatus {
  if (!o.opensAt && !o.deadlineAt) return "rolling";
  const open = o.opensAt ? Date.parse(o.opensAt) : null;
  const close = o.deadlineAt ? Date.parse(o.deadlineAt) : null;
  if (open !== null && now < open) return "upcoming";
  if (close !== null && now > close) return "closed";
  if (close !== null && close - now <= 21 * DAY) return "closing_soon";
  return "open";
}

export function daysUntil(iso: string | null, now: number = Date.now()): number | null {
  if (!iso) return null;
  return Math.ceil((Date.parse(iso) - now) / DAY);
}

export function formatDate(iso: string | null): string {
  if (!iso) return "Rolling / open all year";
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export function monthKey(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}

export function targetDate(o: Opportunity): string | null {
  return getStatus(o) === "upcoming" ? o.opensAt : o.deadlineAt;
}