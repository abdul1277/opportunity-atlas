import { FundingType, OppStatus } from "./types";

export const fundingLabels: Record<FundingType, string> = {
  fully_funded: "Fully Funded",
  partially_funded: "Partially Funded",
  self_funded: "Self-Funded",
  paid: "Paid",
  unpaid: "Unpaid",
  unknown: "See Details",
};

export const statusLabels: Record<OppStatus, string> = {
  upcoming: "Upcoming",
  open: "Open",
  closing_soon: "Closing Soon",
  closed: "Closed",
  rolling: "Rolling",
};

export const fundingClasses: Record<FundingType, string> = {
  fully_funded: "bg-emerald-50 text-success border-emerald-200",
  partially_funded: "bg-teal-50 text-teal border-teal-200",
  self_funded: "bg-slate-100 text-muted border-line",
  paid: "bg-blue-50 text-brand border-blue-200",
  unpaid: "bg-amber-50 text-warning border-amber-200",
  unknown: "bg-slate-100 text-muted border-line",
};

export const statusClasses: Record<OppStatus, string> = {
  upcoming: "bg-indigo-50 text-brand-deep border-indigo-200",
  open: "bg-emerald-50 text-success border-emerald-200",
  closing_soon: "bg-amber-50 text-warning border-amber-300",
  closed: "bg-rose-50 text-danger border-rose-200",
  rolling: "bg-fuchsia-50 text-magenta border-fuchsia-200",
};

export const categoryAccent: Record<string, string> = {
  Scholarship: "#1d4ed8",
  Internship: "#0f766e",
  Fellowship: "#7c3aed",
  Visa: "#b45309",
  Summit: "#be185d",
  Conference: "#0369a1",
  "Youth Program": "#db2777",
  Exchange: "#0891b2",
  Travel: "#ea580c",
  Volunteering: "#15803d",
  Grant: "#4f46e5",
  Competition: "#c026d3",
  "Jobs & Employment": "#2563eb",
  Apprenticeship: "#0d9488",
  "Training & Courses": "#7c3aed",
  "Research Programs": "#0891b2",
  "Startup & Entrepreneurship": "#ea580c",
  "Awards & Prizes": "#ca8a04",
  "Summer Schools": "#4f46e5",
  "Mentorship Programs": "#db2777",
};

export const categoryBlurb: Record<string, string> = {
  Scholarship: "Bachelor, Master and PhD funding",
  Internship: "Paid, remote and research placements",
  Fellowship: "Leadership and research fellowships",
  Visa: "Work, job-seeker and nomad visas",
  Summit: "Global summits and delegations",
  Conference: "Academic and industry conferences",
  "Youth Program": "Youth leadership and forums",
  Exchange: "Student and cultural exchange",
  Travel: "Work & travel and mobility programs",
  Volunteering: "Funded international volunteering",
  Grant: "Project, startup and travel grants",
  Competition: "Hackathons, awards and contests",
  "Jobs & Employment": "International, remote and sponsored jobs",
  Apprenticeship: "Paid practical training and work experience",
  "Training & Courses": "Free courses and funded skills programmes",
  "Research Programs": "Research placements and assistantships",
  "Startup & Entrepreneurship": "Incubators, accelerators and startup support",
  "Awards & Prizes": "International awards, prizes and recognition",
  "Summer Schools": "International summer and winter schools",
  "Mentorship Programs": "Career guidance and expert mentorship",
};

export const CATEGORIES = Object.keys(categoryAccent);
export const LEVELS = ["High school", "Bachelor", "Master", "PhD", "Professional"];