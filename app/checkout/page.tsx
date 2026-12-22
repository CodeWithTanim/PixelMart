"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { useStore } from "@/context/StoreContext";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, ShoppingBag, ShieldCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const { cart, removeFromCart, clearCart } = useStore();
  const [couponCode, setCouponCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [stripeLoading, setStripeLoading] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const productDiscount = cart.reduce((acc, item) => {
    const eff = item.discountPrice != null && item.discountPrice < item.price ? item.discountPrice : item.price;
    return acc + (item.price - eff);
  }, 0);

  const normalizedCoupon = couponCode.trim().toUpperCase();
  let couponDiscount = 0;
  if (normalizedCoupon === "PIXEL10") couponDiscount = (subtotal - productDiscount) * 0.1;
  else if (normalizedCoupon === "WELCOME20") couponDiscount = (subtotal - productDiscount) * 0.2;

  const totalDiscount = productDiscount + couponDiscount;
  const finalAmount = Math.max(0, subtotal - totalDiscount);

  const handlePlaceOrder = async () => {
    if (!session?.user) {
      toast.info("Please log in to complete your purchase.");
      router.push("/login?callbackUrl=/checkout");
      return;
    }
    if (cart.length === 0) return;

    setLoading(true);
    try {
      const res = await apiFetch<{ data: { orderId: string } }>("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          items: cart.map((p) => ({ productId: p._id })),
          couponCode: normalizedCoupon || undefined,
        }),
      });
      clearCart();
      toast.success("Order placed successfully!");
      router.push(`/payment/success?orderId=${encodeURIComponent(res.data.orderId)}`);
    } catch (err: any) {
      toast.error(err.message || "Checkout failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleStripeCheckout = async () => {
    if (!session?.user) {
      toast.info("Please log in to complete your purchase.");
      router.push("/login?callbackUrl=/checkout");
      return;
    }
    if (cart.length === 0) return;

    setStripeLoading(true);
    try {
      const res = await apiFetch<{ url: string }>("/api/payments/stripe/create-checkout-session", {
        method: "POST",
        body: JSON.stringify({
          items: cart.map((p) => ({ productId: p._id })),
          couponCode: normalizedCoupon || undefined,
        }),
      });
      if (res.url) {
        clearCart();
        window.location.href = res.url;
      }
    } catch (err: any) {
      toast.error(err.message || "Stripe checkout failed.");
      setStripeLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <ShoppingBag className="mx-auto mb-4 h-12 w-12 text-slate-400" />
        <h1 className="text-2xl font-extrabold text-[#25251F]">Your Cart is Empty</h1>
        <p className="mt-2 text-sm text-[#55554F]">Explore our marketplace to find templates, UI kits, and code.</p>
        <Link href="/explore">
          <Button className="mt-6">Browse Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-extrabold text-[#25251F]">Checkout</h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => {
            const eff = item.discountPrice ?? item.price;
            return (
              <div
                key={item._id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#D8D0C2] bg-white p-4"
              >
                <div className="flex items-center gap-4">
                  <img src={item.thumbnail} alt={item.name} className="h-16 w-24 rounded-lg object-cover" />
                  <div>
                    <Link href={`/products/${item._id}`} className="font-bold text-[#25251F] hover:text-[#515A38]">
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#55554F]">{item.category} • {item.fileType}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-[#25251F]">{formatPrice(eff)}</span>
                  <button onClick={() => removeFromCart(item._id)} className="text-slate-400 hover:text-rose-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#55554F]">
                  Coupon Code
                </label>
                <Input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter coupon code"
                />
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-4 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-emerald-600">
                  <span>Applicable Discount</span>
                  <span>-{formatPrice(totalDiscount)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2 text-base font-extrabold text-[#25251F]">
                  <span>Final Amount</span>
                  <span>{formatPrice(finalAmount)}</span>
                </div>
              </div>

              <Button
                className="w-full bg-[#635BFF] text-white hover:bg-[#5249F5]"
                size="lg"
                onClick={handleStripeCheckout}
                disabled={loading || stripeLoading}
              >
                {stripeLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                      <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z" />
                    </svg>
                    Pay with Stripe
                  </span>
                )}
              </Button>

              <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Secured by Stripe
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
