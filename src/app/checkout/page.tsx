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

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <ShoppingBag className="mx-auto mb-4 h-12 w-12 text-slate-400" />
        <h1 className="text-2xl font-extrabold text-slate-900">Your Cart is Empty</h1>
        <p className="mt-2 text-sm text-slate-500">Explore our marketplace to find templates, UI kits, and code.</p>
        <Link href="/explore">
          <Button className="mt-6">Browse Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-extrabold text-slate-900">Checkout</h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-2">
          {cart.map((item) => {
            const eff = item.discountPrice ?? item.price;
            return (
              <div
                key={item._id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center gap-4">
                  <img src={item.thumbnail} alt={item.name} className="h-16 w-24 rounded-lg object-cover" />
                  <div>
                    <Link href={`/products/${item._id}`} className="font-bold text-slate-900 hover:text-indigo-600">
                      {item.name}
                    </Link>
                    <p className="text-xs text-slate-500">{item.category} • {item.fileType}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-slate-900">{formatPrice(eff)}</span>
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
                <label className="mb-1.5 block text-xs font-medium text-slate-500">
                  Coupon Code (Try PIXEL10 or WELCOME20)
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
                <div className="flex justify-between border-t border-slate-100 pt-2 text-base font-extrabold text-slate-900">
                  <span>Final Amount</span>
                  <span>{formatPrice(finalAmount)}</span>
                </div>
              </div>

              <Button className="w-full" size="lg" onClick={handlePlaceOrder} disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Complete Order (Demo Checkout)"}
              </Button>

              <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                SSLCommerz gateway integration ready
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
