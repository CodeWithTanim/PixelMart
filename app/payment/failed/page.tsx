import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PaymentFailedPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <XCircle className="mx-auto mb-4 h-14 w-14 text-rose-600" />
      <h1 className="text-3xl font-extrabold text-[#25251F]">Payment Failed</h1>
      <p className="mt-2 text-sm text-slate-600">
        We could not process your payment. Please try again or contact support.
      </p>
      <Link href="/checkout">
        <Button className="mt-6">Return to Checkout</Button>
      </Link>
    </div>
  );
}
