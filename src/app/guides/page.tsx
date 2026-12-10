"use client";
import { useState } from "react";
import Link from "next/link";

const guides = [
  { tag: "Scholarships", title: "How to Apply for Scholarships Abroad", intro: "A repeatable process that works for most international scholarship applications.", steps: ["Shortlist 5–8 programs that match your profile and funding needs.", "Read the official eligibility criteria line by line before investing time.", "Prepare core documents once: CV, transcripts, passport, language proof.", "Tailor your motivation letter to each program's mission.", "Request reference letters at least 3–4 weeks before the deadline.", "Submit early and keep a copy of every submitted document."] },
  { tag: "Visas", title: "Documents Required for Student Visas", intro: "The checklist most embassies expect. Always confirm on the official embassy site.", steps: ["Valid passport with sufficient blank pages.", "Official admission or enrollment letter.", "Proof of funds: bank statements, scholarship award or sponsor letter.", "Academic transcripts and degree certificates.", "Language test score if required.", "Health insurance and medical certificate where required.", "Completed visa application form and fee receipt."] },
  { tag: "Applications", title: "How to Write a Winning Motivation Letter", intro: "Structure your letter so reviewers instantly see fit and impact.", steps: ["Open with a specific hook: a problem you want to solve.", "Connect your background to the program's goals in one paragraph.", "Show evidence: projects, results, leadership moments.", "Explain why this program, this country, this university.", "Close with a concrete plan for after the program.", "Keep it to one page and proofread twice."] },
  { tag: "Jobs", title: "How to Find Visa-Sponsored Jobs", intro: "Search smarter and avoid scams when targeting sponsored roles.", steps: ["Use official government sponsor lists to verify employers.", "Search job boards with visa sponsorship filters.", "Target shortage occupations in your destination country.", "Never pay an employer for a job offer or sponsorship.", "Tailor your CV to the destination country's format.", "Confirm the offer in writing before applying for the visa."] },
  { tag: "Funding", title: "Fully Funded vs Partially Funded vs Self-Funded", intro: "Know exactly what you will receive before you commit.", steps: ["Fully funded: tuition, living costs and travel are usually covered.", "Partially funded: some costs are covered; budget the remainder.", "Self-funded: you cover costs, but the program may still be prestigious.", "Always check whether the stipend covers rent in the host city.", "Ask whether insurance, visa fees and flights are included.", "Plan a written budget before accepting any offer."] },
  { tag: "Events", title: "Getting Funded to Attend Summits & Conferences", intro: "Most funded seats come from partner scholarships, not the organiser.", steps: ["Find the event's sponsored delegate or scholarship page.", "Check partner organisations in your country or region.", "Prepare an impact statement showing what you will do afterwards.", "Apply early; sponsored seats close before general registration.", "Request an invitation letter for your visa application.", "Confirm exactly what the sponsorship covers in writing."] },
];

export default function Guides() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div>
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <h1 className="text-3xl font-bold md:text-4xl">Application Guides</h1>
        <p className="mt-3 text-muted">Clear, step-by-step guidance. Select a guide to expand it.</p>
      </header>
      <div className="mx-auto max-w-3xl space-y-3">
        {guides.map((g, i) => (
          <div key={g.title} className={`overflow-hidden rounded-2xl border bg-surface shadow-sm transition ${open === i ? "border-brand" : "border-line"}`}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
              <div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-brand">{g.tag}</span>
                <h2 className="mt-2 text-lg font-bold text-ink">{g.title}</h2>
              </div>
              <span className={`text-2xl font-bold text-brand transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}>+</span>
            </button>
            {open === i && (
              <div className="border-t border-line px-6 py-5">
                <p className="mb-4 text-sm text-muted">{g.intro}</p>
                <ol className="space-y-2">
                  {g.steps.map((s, j) => (
                    <li key={j} className="flex gap-3 text-sm text-ink">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{j + 1}</span>
                      <span className="leading-relaxed">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-muted">
        Ready to apply? <Link href="/opportunities" className="font-bold text-brand hover:underline">Browse all opportunities →</Link>
      </p>
    </div>
  );
}