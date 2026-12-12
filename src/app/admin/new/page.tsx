export const dynamic = "force-dynamic";
import { requireAdmin } from "@/lib/adminAuth";
import OpportunityForm from "@/components/OpportunityForm";

export default async function New() {
  await requireAdmin();
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">New opportunity</h1>
      <OpportunityForm />
    </div>
  );
}