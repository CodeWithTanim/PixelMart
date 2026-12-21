"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

function SuccessContent() {
  const params = useSearchParams();
  const orderId = params.get("orderId");

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-emerald-600" />
      <h1 className="text-3xl font-extrabold text-slate-900">Payment Successful!</h1>
      <p className="mt-2 text-sm text-slate-600">
        Thank you for your purchase. {orderId ? `Order ID: ${orderId}` : ""}
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/dashboard/buyer/purchases">
          <Button>View My Purchases</Button>
        </Link>
        <Link href="/explore">
          <Button variant="outline">Continue Exploring</Button>
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
