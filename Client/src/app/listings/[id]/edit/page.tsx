import { PageContainer, PageHeading } from "@/components/layout/page-container";
import { ListingForm } from "@/components/listings/listing-form";

export default async function EditListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <PageContainer className="max-w-4xl">
      <PageHeading eyebrow="YOUR LISTINGS" title="Edit listing" description={`Update the details for listing ${id}.`} />
      <section className="mb-5 rounded-md border border-brand-border bg-white p-4">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-brand-muted">Listing status</p>
        <p className="mt-1 text-sm text-brand-ink">Status is not loaded yet</p>
      </section>
      <ListingForm submitLabel="Save changes" />
      <div className="mt-5 border-t border-brand-border pt-5">
        <button
          type="button"
          disabled
          className="min-h-10 rounded border border-rose-200 px-4 text-xs font-semibold text-rose-700 opacity-60"
        >
          Delete or archive listing
        </button>
      </div>
    </PageContainer>
  );
}
