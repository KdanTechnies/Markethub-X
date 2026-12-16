import { LoadingState } from "@/components/ui/async-state";

export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <LoadingState label="Loading page" />
    </main>
  );
}
