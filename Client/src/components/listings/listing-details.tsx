import Link from "next/link";
import Image from "next/image";
import { Heart, ImageOff, MessageCircle, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/async-state";
import { ListingCard, type ListingCardView } from "@/components/marketplace/listing-card";

export type ListingDetailsView = {
  id: string;
  title: string;
  price: string;
  description: string;
  condition: string;
  category: string;
  location: string;
  negotiable: boolean;
  postedAt?: string;
  images: string[];
  seller?: { id: string; displayName: string; location?: string; verified?: boolean; memberSince?: string };
  relatedListings?: ListingCardView[];
};

export function ListingDetails({ listing }: { listing?: ListingDetailsView }) {
  const unavailable = "Listing information is not loaded yet.";
  return (
    <>
      <div className="mt-6 grid gap-7 lg:grid-cols-[1.15fr_0.85fr]">
        <section aria-label="Product image gallery" className="space-y-3">
          {listing?.images.length ? <div className="grid gap-3 sm:grid-cols-2">{listing.images.map((image, index) => <div key={`${image}-${index}`} className="relative aspect-[4/3] overflow-hidden rounded-md border border-brand-border bg-white"><Image src={image} alt={`${listing.title}, photo ${index + 1}`} fill sizes="(max-width: 640px) 100vw, 50vw" unoptimized className="object-cover" /></div>)}</div> : <div className="grid min-h-72 place-items-center rounded-md border border-brand-border bg-white text-brand-muted"><div className="text-center"><ImageOff className="mx-auto" size={35} /><p className="mt-2 text-xs">{unavailable}</p></div></div>}
        </section>
        <section aria-labelledby="listing-title" className="space-y-5">
          <div><p className="text-xs text-brand-muted">Listing reference: {listing?.id ?? "—"}</p><h1 id="listing-title" className="mt-2 font-display text-2xl font-bold text-brand-navy">{listing?.title ?? "Listing details"}</h1><p className="mt-2 text-2xl font-bold text-brand-green">{listing?.price ?? unavailable}</p></div>
          <div className="flex flex-wrap gap-2">
            <Link href="/messages" className="inline-flex min-h-10 items-center gap-2 rounded bg-brand-navy px-4 text-xs font-semibold text-white"><MessageCircle size={16} />Contact seller</Link>
            <Link href="/messages" className="inline-flex min-h-10 items-center gap-2 rounded border border-brand-border px-4 text-xs font-semibold text-brand-navy"><MessageCircle size={16} />Start conversation</Link>
            <Link href="/favorites" className="inline-flex min-h-10 items-center gap-2 rounded border border-brand-border px-4 text-xs font-semibold text-brand-navy"><Heart size={16} />Add to favorites</Link>
            <Button disabled variant="quiet"><ShieldAlert size={16} />Report listing</Button>
          </div>
          <section className="rounded-md border border-brand-border bg-white p-4"><h2 className="font-display font-bold text-brand-navy">Item details</h2><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-brand-ink">{listing?.description ?? unavailable}</p><dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-xs"><dt className="text-brand-muted">Condition</dt><dd>{listing?.condition ?? unavailable}</dd><dt className="text-brand-muted">Category</dt><dd>{listing?.category ?? unavailable}</dd><dt className="text-brand-muted">Location</dt><dd>{listing?.location ?? unavailable}</dd><dt className="text-brand-muted">Price negotiable</dt><dd>{listing ? (listing.negotiable ? "Yes" : "No") : unavailable}</dd><dt className="text-brand-muted">Date posted</dt><dd>{listing?.postedAt ?? unavailable}</dd></dl></section>
          <section className="rounded-md border border-brand-border bg-white p-4"><h2 className="font-display font-bold text-brand-navy">Seller</h2>{listing?.seller ? <div className="mt-3 space-y-2 text-sm"><Link href={`/profile/${encodeURIComponent(listing.seller.id)}`} className="font-semibold text-emerald-800 underline">{listing.seller.displayName}</Link><p className="text-brand-muted">{listing.seller.location ?? "Location not provided"}</p><p className="text-brand-muted">{listing.seller.verified ? "Verified seller" : "Verification status unavailable"}</p>{listing.seller.memberSince ? <p className="text-xs text-brand-muted">Member since {listing.seller.memberSince}</p> : null}</div> : <p className="mt-2 text-sm text-brand-muted">Seller information is not loaded yet.</p>}</section>
        </section>
      </div>
      <section className="mt-10" aria-labelledby="related-listings"><h2 id="related-listings" className="mb-4 font-display text-xl font-bold text-brand-navy">Related listings</h2>{listing?.relatedListings?.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{listing.relatedListings.map((related) => <ListingCard key={related.id} listing={related} />)}</div> : <EmptyState title="Related listings are not loaded yet" description="Related items will appear here when listing data is available." />}</section>
    </>
  );
}
