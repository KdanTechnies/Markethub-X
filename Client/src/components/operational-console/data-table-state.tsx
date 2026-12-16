import { EmptyState } from "@/components/ui/async-state";
import { IntegrationNotice } from "@/components/ui/integration-notice";

export function AdminDataState({ subject }: { subject: string }) {
  return (
    <div className="space-y-4">
      <IntegrationNotice domain="admin">{subject} information will appear here when it’s available.</IntegrationNotice>
      <div className="flex flex-col gap-3 rounded-md border border-brand-border bg-white p-4 sm:flex-row">
        <input disabled aria-label={`Search ${subject}`} placeholder="Search coming soon" className="min-h-10 flex-1 rounded border border-brand-border bg-slate-50 px-3 text-xs" />
        <button disabled className="rounded border border-brand-border px-4 py-2 text-xs font-semibold text-brand-muted">Filters coming soon</button>
      </div>
      <div className="overflow-x-auto rounded-md border border-brand-border bg-white p-4">
        <table className="w-full min-w-[520px] text-left text-xs">
          <caption className="mb-3 text-left font-semibold text-brand-navy">{subject} overview</caption>
          <thead>
            <tr className="border-b border-brand-border text-brand-muted">
              <th className="px-2 py-3">Details</th>
              <th className="px-2 py-3">Status</th>
              <th className="px-2 py-3">Authorized actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-2 py-6 text-brand-muted">Records are not loaded yet.</td>
              <td className="px-2 py-6 text-brand-muted">Status unavailable</td>
              <td className="px-2 py-6">
                <button
                  type="button"
                  disabled
                  className="rounded border border-brand-border px-3 py-2 text-brand-muted opacity-60"
                >
                  Actions from the backend
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <EmptyState title={`${subject} data is not loaded`} description="Records will appear here after an authorized backend response." />
    </div>
  );
}
