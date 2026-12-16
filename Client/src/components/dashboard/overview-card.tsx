import { EmptyState } from "@/components/ui/async-state";
import { IntegrationNotice } from "@/components/ui/integration-notice";
import Link from "next/link";

export function DashboardOverview() {
  return (
    <div className="space-y-5">
      <IntegrationNotice domain="users">Your marketplace activity will appear here.</IntegrationNotice>
      <section className="flex flex-col gap-3 rounded-md border border-brand-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="font-display font-bold text-brand-navy">Profile summary</h2><p className="mt-1 text-sm text-brand-muted">Your profile details will appear here when account data loads.</p></div>
        <Link href="/profile" className="shrink-0 text-xs font-semibold text-emerald-800 underline">Manage profile</Link>
      </section>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{["My listings", "Favorites", "Messages", "Notifications"].map((label) => <div key={label} className="rounded-md border border-brand-border bg-white p-4"><p className="text-xs text-brand-muted">{label}</p><p className="mt-3 text-sm font-semibold text-brand-navy">Waiting for account data</p></div>)}</div>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="space-y-3 rounded-md border border-brand-border bg-white p-4">
          <div className="flex items-center justify-between"><h2 className="font-display font-bold text-brand-navy">My listings</h2><Link href="/listings/new" className="text-xs font-semibold text-emerald-800">Create listing</Link></div>
          <EmptyState title="Listings are not loaded yet" description="Listing information will appear here when your account data loads." />
        </section>
        <section className="space-y-3 rounded-md border border-brand-border bg-white p-4">
          <div className="flex items-center justify-between"><h2 className="font-display font-bold text-brand-navy">Favorites preview</h2><Link href="/favorites" className="text-xs font-semibold text-emerald-800">View favorites</Link></div>
          <EmptyState title="Favorites are not loaded yet" description="Saved listings will appear here when your account data loads." />
        </section>
        <section className="space-y-3 rounded-md border border-brand-border bg-white p-4">
          <div className="flex items-center justify-between"><h2 className="font-display font-bold text-brand-navy">Recent messages</h2><Link href="/messages" className="text-xs font-semibold text-emerald-800">Open messages</Link></div>
          <EmptyState title="Messages are not loaded yet" description="Your conversations will appear here when messaging data loads." />
        </section>
        <section className="space-y-3 rounded-md border border-brand-border bg-white p-4">
          <div className="flex items-center justify-between"><h2 className="font-display font-bold text-brand-navy">Notifications</h2><Link href="/notifications" className="text-xs font-semibold text-emerald-800">View notifications</Link></div>
          <EmptyState title="Notifications are not loaded yet" description="Your account updates will appear here when notification data loads." />
        </section>
      </div>
      <Link href="/profile" className="inline-block text-xs font-semibold text-emerald-800 underline">Account settings</Link>
    </div>
  );
}
