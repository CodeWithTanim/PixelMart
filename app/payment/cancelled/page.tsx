import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PaymentCancelledPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <AlertCircle className="mx-auto mb-4 h-14 w-14 text-amber-500" />
      <h1 className="text-3xl font-extrabold text-[#25251F]">Payment Cancelled</h1>
      <p className="mt-2 text-sm text-slate-600">
        Your payment was cancelled. Your cart items are still saved.
      </p>
      <Link href="/checkout">
        <Button className="mt-6">Back to Checkout</Button>
      </Link>
    </div>
  );
}
