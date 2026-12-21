"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h2 className="mb-2 text-2xl font-bold text-slate-900">Something went wrong!</h2>
      <p className="mb-6 max-w-md text-sm text-slate-500">
        {error.message || "An unexpected error occurred while loading this page."}
      </p>
      <Button onClick={() => reset()}>Try again</Button>
    </div>
  );
}
