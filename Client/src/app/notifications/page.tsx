import { PageContainer, PageHeading } from "@/components/layout/page-container";
import { IntegrationNotice } from "@/components/ui/integration-notice";
import { EmptyState } from "@/components/ui/async-state";
import { SessionBoundary } from "@/components/ui/session-boundary";

export default function NotificationsPage() {
  return (
    <PageContainer>
      <PageHeading
        eyebrow="ACCOUNT UPDATES"
        title="Notifications"
        description="Stay up to date with messages, listings, meetups, verification, and account activity."
      />
      <div className="space-y-5">
        <SessionBoundary state="loading" />
        <IntegrationNotice domain="users">
          Notification records and unread counts will appear here.
        </IntegrationNotice>
        <div className="flex justify-end">
          <button
            type="button"
            disabled
            className="min-h-10 rounded border border-brand-border px-4 text-xs font-semibold text-brand-muted opacity-60"
          >
            Mark all as read
          </button>
        </div>
        <section className="overflow-hidden rounded-md border border-brand-border bg-white" aria-label="Notification list">
          <EmptyState
            title="Notifications are not loaded yet"
            description="New messages, listing updates, verification updates, meetup updates, account notices, and administrative notices will appear here."
          />
        </section>
        <ul className="sr-only" aria-label="Notification read status">
          <li>Unread status is not loaded</li>
        </ul>
      </div>
    </PageContainer>
  );
}
