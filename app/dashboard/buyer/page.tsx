"use client";

import { useEffect, useState } from "react";
import { LayoutDashboard, ShoppingBag, Star, User } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const buyerNavItems = [
  { href: "/dashboard/buyer", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/buyer/purchases", label: "My Purchases", icon: <ShoppingBag className="h-4 w-4" /> },
  { href: "/dashboard/buyer/reviews", label: "My Reviews", icon: <Star className="h-4 w-4" /> },
  { href: "/dashboard/buyer/profile", label: "Profile", icon: <User className="h-4 w-4" /> },
];

export default function BuyerDashboardPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    apiFetch<{ data: any }>("/api/dashboard/buyer")
      .then((res) => setStats(res.data))
      .catch(() => {});
  }, []);

  return (
    <DashboardShell title="Buyer Dashboard" allowedRoles={["buyer", "seller", "admin"]} navItems={buyerNavItems}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Purchases", value: stats?.totalPurchases ?? 0 },
          { label: "Total Spent", value: formatPrice(stats?.totalSpent ?? 0) },
          { label: "Downloadable Assets", value: stats?.downloadableCount ?? 0 },
          { label: "Reviews Written", value: stats?.totalReviews ?? 0 },
        ].map((card) => (
          <Card key={card.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium uppercase text-slate-500">{card.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-extrabold text-slate-900">{card.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Purchases</CardTitle>
        </CardHeader>
        <CardContent>
          {!stats?.recentOrders?.length ? (
            <p className="text-sm text-slate-500">You have not purchased any digital products yet.</p>
          ) : (
            <div className="space-y-3">
              {stats.recentOrders.map((order: any) => (
                <div key={order._id} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-none">
                  <div>
                    <p className="font-semibold text-slate-900">{order.orderId}</p>
                    <p className="text-xs text-slate-500">{order.items.map((i: any) => i.productName).join(", ")}</p>
                  </div>
                  <span className="font-bold text-indigo-600">{formatPrice(order.totalAmount)}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
