import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { IntegrationNotice } from "@/components/ui/integration-notice";
import { ListingDetails } from "@/components/listings/listing-details";

export default async function ListingDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <PageContainer>
      <Link href="/marketplace" className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-emerald-800"><ArrowLeft size={14} />Back to marketplace</Link>
      <IntegrationNotice domain="listings">Listing details, seller data, and related items will be shown from the marketplace API response.</IntegrationNotice>
      <ListingDetails listing={undefined} />
      <span className="sr-only">Listing requested: {id}</span>
    </PageContainer>
  );
}
