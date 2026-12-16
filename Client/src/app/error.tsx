"use client";

import { ErrorState } from "@/components/ui/async-state";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16 sm:px-8">
      <ErrorState
        error={new Error("Please try again. If the problem continues, refresh the page.")}
        retry={reset}
      />
    </main>
  );
}
