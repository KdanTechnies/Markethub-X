"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { listingDraftSchema, type ListingDraft } from "@/schemas/listing.schema";
import { FormField, TextArea, TextInput } from "@/components/ui/form-field";
import { Button } from "@/components/ui/button";

type ImagePreview = { file: File; url: string };

export function ListingForm({ initialValues, submitLabel = "Publish listing" }: { initialValues?: Partial<ListingDraft>; submitLabel?: string }) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<ImagePreview[]>([]);
  const { register, handleSubmit, formState: { errors } } = useForm<ListingDraft>({
    resolver: zodResolver(listingDraftSchema),
    defaultValues: { negotiable: false, ...initialValues },
  });

  useEffect(() => {
    const nextPreviews = selectedFiles.map((file) => ({ file, url: URL.createObjectURL(file) }));
    setPreviews(nextPreviews);
    return () => nextPreviews.forEach(({ url }) => URL.revokeObjectURL(url));
  }, [selectedFiles]);

  return (
    <form className="space-y-5" onSubmit={handleSubmit(() => toast.info("Listing services are being connected. Please try again shortly."))}>
      <FormField label="Item title" id="listing-title" error={errors.title?.message}><TextInput id="listing-title" {...register("title")} /></FormField>
      <FormField label="Description" id="listing-description" error={errors.description?.message}><TextArea id="listing-description" {...register("description")} /></FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Category" id="listing-category" error={errors.category?.message}><TextInput id="listing-category" {...register("category")} placeholder="Choose a category" /></FormField>
        <FormField label="Condition" id="listing-condition" error={errors.condition?.message}><TextInput id="listing-condition" {...register("condition")} placeholder="Choose a condition" /></FormField>
        <FormField label="Price" id="listing-price" error={errors.price?.message}><TextInput id="listing-price" type="number" step="any" {...register("price")} /></FormField>
        <FormField label="Location" id="listing-location" error={errors.location?.message}><TextInput id="listing-location" {...register("location")} /></FormField>
      </div>
      <label className="flex items-center gap-2 text-xs"><input type="checkbox" {...register("negotiable")} />Price is negotiable</label>
      <FormField label="Photos" id="listing-photos">
        <TextInput id="listing-photos" type="file" accept="image/*" multiple aria-describedby="upload-help" onChange={(event) => { const files = Array.from(event.currentTarget.files ?? []); setSelectedFiles((current) => [...current, ...files]); event.currentTarget.value = ""; }} />
        <span id="upload-help" className="text-xs text-brand-muted">Choose multiple photos to preview them. Upload will follow the backend’s documented workflow.</span>
      </FormField>
      {previews.length > 0 ? <ul aria-label="Selected image previews" className="grid grid-cols-2 gap-3 sm:grid-cols-3">{previews.map(({ file, url }, index) => <li key={`${file.name}-${file.lastModified}-${index}`} className="relative overflow-hidden rounded border border-brand-border bg-white">
        <Image src={url} alt={`Preview of ${file.name}`} width={640} height={480} unoptimized className="h-36 w-full object-cover" />
        <p className="truncate px-2 py-1 text-xs text-brand-ink">{file.name}</p>
        <button type="button" aria-label={`Remove ${file.name}`} className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-white/95 text-brand-navy shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green" onClick={() => setSelectedFiles((current) => current.filter((_, fileIndex) => fileIndex !== index))}><X size={16} /></button>
      </li>)}</ul> : null}
      <Button type="submit" variant="secondary">{submitLabel}</Button>
    </form>
  );
}
