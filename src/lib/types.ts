export type FundingType = "fully_funded" | "partially_funded" | "self_funded" | "paid" | "unpaid" | "unknown";
export type OppStatus = "upcoming" | "open" | "closing_soon" | "closed" | "rolling";
export type Mode = "onsite" | "remote" | "hybrid" | "varies";

export interface Eligibility {
  nationality: string;
  age: string;
  education: string[];
  field: string;
  experience: string;
  language: string;
  other: string[];
}

export interface Opportunity {
  id: string;
  title: string;
  slug: string;
  category: string;
  country: string;
  region: string;
  organization: string;
  hostType: string;
  fundingType: FundingType;
  summary: string;
  description: string;
  benefits: string[];
  coverage: string[];
  costs: string[];
  eligibility: Eligibility;
  documents: string[];
  steps: string[];
  tips: string[];
  officialUrl: string;
  applyUrl: string;
  opensAt: string | null;
  deadlineAt: string | null;
  timezone: string;
  dateNote: string;
  duration: string;
  mode: Mode;
  featured: boolean;
  verifiedAt: string;
  tags: string[];
}