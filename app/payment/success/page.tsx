"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api";

function SuccessContent() {
  const params = useSearchParams();
  const orderId = params.get("orderId");
  const sessionId = params.get("session_id");
  const [verifying, setVerifying] = useState(Boolean(sessionId));

  useEffect(() => {
    if (!sessionId) return;
    apiFetch(`/api/payments/stripe/verify?session_id=${encodeURIComponent(sessionId)}`)
      .catch(() => {})
      .finally(() => setVerifying(false));
  }, [sessionId]);

  if (verifying) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-[#515A38]" />
        <h1 className="text-2xl font-bold text-[#25251F]">Verifying Stripe Payment...</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-emerald-600" />
      <h1 className="text-3xl font-extrabold text-[#25251F]">Payment Successful!</h1>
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
