import { Opportunity } from "@/lib/types";
import { CATEGORIES } from "@/lib/labels";
import { saveOpportunity } from "@/app/admin/actions";

const input = "w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-blue-100";
const label = "mb-1 block text-xs font-bold uppercase tracking-wide text-muted";

function Field({ name, label: l, defaultValue, placeholder, type = "text", required }: { name: string; label: string; defaultValue?: string; placeholder?: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className={label} htmlFor={name}>{l}</label>
      <input id={name} name={name} type={type} defaultValue={defaultValue} placeholder={placeholder} required={required} className={input} />
    </div>
  );
}

function Area({ name, label: l, defaultValue, rows = 4, hint }: { name: string; label: string; defaultValue?: string; rows?: number; hint?: string }) {
  return (
    <div>
      <label className={label} htmlFor={name}>{l}</label>
      <textarea id={name} name={name} rows={rows} defaultValue={defaultValue} className={input} />
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export default function OpportunityForm({ item }: { item?: Opportunity }) {
  const e = item?.eligibility;
  return (
    <form action={saveOpportunity} className="space-y-8 rounded-3xl border border-line bg-surface p-6 md:p-8">
      <section className="grid gap-4 md:grid-cols-2">
        <Field name="title" label="Title *" required defaultValue={item?.title} placeholder="Chevening Scholarships" />
        <Field name="slug" label="Slug (auto from title if empty)" defaultValue={item?.slug} placeholder="chevening-scholarships" />
        <div>
          <label className={label} htmlFor="category">Category</label>
          <select id="category" name="category" defaultValue={item?.category ?? "Scholarship"} className={input}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="fundingType">Funding type</label>
          <select id="fundingType" name="fundingType" defaultValue={item?.fundingType ?? "fully_funded"} className={input}>
            <option value="fully_funded">Fully Funded</option>
            <option value="partially_funded">Partially Funded</option>
            <option value="self_funded">Self-Funded</option>
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
            <option value="unknown">See Details</option>
          </select>
        </div>
        <Field name="organization" label="Organization / University" defaultValue={item?.organization} />
        <Field name="hostType" label="Host type" defaultValue={item?.hostType ?? "Organization"} />
        <Field name="country" label="Country" defaultValue={item?.country ?? "Global"} />
        <Field name="region" label="Region" defaultValue={item?.region ?? "Global"} />
        <Field name="duration" label="Duration" defaultValue={item?.duration ?? "Varies"} />
        <div>
          <label className={label} htmlFor="mode">Mode</label>
          <select id="mode" name="mode" defaultValue={item?.mode ?? "onsite"} className={input}>
            <option value="onsite">On-site</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="varies">Varies</option>
          </select>
        </div>
        <Field name="opensAt" label="Applications open (UTC)" type="datetime-local" defaultValue={item?.opensAt ? item.opensAt.slice(0, 16) : ""} />
        <Field name="deadlineAt" label="Deadline (UTC)" type="datetime-local" defaultValue={item?.deadlineAt ? item.deadlineAt.slice(0, 16) : ""} />
        <Field name="officialUrl" label="Official website URL" defaultValue={item?.officialUrl} placeholder="https://..." />
        <Field name="applyUrl" label="Apply URL" defaultValue={item?.applyUrl} placeholder="https://..." />
      </section>

      <section className="space-y-4">
        <Area name="summary" label="Short summary" rows={2} defaultValue={item?.summary} />
        <Area name="description" label="Full description" rows={5} defaultValue={item?.description} />
        <Area name="benefits" label="Benefits (one per line)" defaultValue={item?.benefits.join("\n")} />
        <Field name="coverage" label="Coverage tags (comma separated)" defaultValue={item?.coverage.join(", ")} placeholder="Tuition, Stipend, Travel" />
        <Area name="costs" label="Costs applicant may cover (one per line)" defaultValue={item?.costs.join("\n")} />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Field name="nationality" label="Eligibility: nationality" defaultValue={e?.nationality} />
        <Field name="age" label="Eligibility: age" defaultValue={e?.age} />
        <Field name="education" label="Eligibility: levels (comma separated)" defaultValue={e?.education.join(", ")} placeholder="Bachelor, Master" />
        <Field name="field" label="Eligibility: field of study" defaultValue={e?.field} />
        <Field name="experience" label="Eligibility: experience" defaultValue={e?.experience} />
        <Field name="language" label="Eligibility: language" defaultValue={e?.language} />
        <div className="md:col-span-2"><Area name="other" label="Eligibility: other conditions (one per line)" rows={2} defaultValue={e?.other.join("\n")} /></div>
      </section>

      <section className="space-y-4">
        <Area name="documents" label="Required documents (one per line)" defaultValue={item?.documents.join("\n")} />
        <Area name="steps" label="How to apply steps (one per line)" defaultValue={item?.steps.join("\n")} />
        <Area name="tips" label="Application tips (one per line)" rows={2} defaultValue={item?.tips.join("\n")} />
        <Field name="tags" label="Tags (comma separated)" defaultValue={item?.tags.join(", ")} />
        <Field name="dateNote" label="Date note / disclaimer" defaultValue={item?.dateNote} />
        <label className="flex items-center gap-3 text-sm font-semibold text-ink">
          <input type="checkbox" name="featured" defaultChecked={item?.featured ?? false} className="h-4 w-4 accent-[#1d4ed8]" />
          Show in Featured section
        </label>
      </section>

      <div className="flex flex-wrap gap-3">
        <button type="submit" className="rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-deep">{item ? "Save changes" : "Publish opportunity"}</button>
        <a href="/admin" className="rounded-xl border border-line px-6 py-3 text-sm font-bold text-muted hover:border-danger hover:text-danger">Cancel</a>
      </div>
    </form>
  );
}