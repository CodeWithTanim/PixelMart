"use client";

import { useEffect, useState } from "react";
import { LayoutDashboard, Users, Store, Package, ShoppingCart, CreditCard, MessageSquare } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const adminNavItems = [
  { href: "/dashboard/admin", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/admin/users", label: "Users", icon: <Users className="h-4 w-4" /> },
  { href: "/dashboard/admin/sellers", label: "Seller Apps", icon: <Store className="h-4 w-4" /> },
  { href: "/dashboard/admin/products", label: "Products", icon: <Package className="h-4 w-4" /> },
  { href: "/dashboard/admin/orders", label: "Orders", icon: <ShoppingCart className="h-4 w-4" /> },
  { href: "/dashboard/admin/payments", label: "Payments", icon: <CreditCard className="h-4 w-4" /> },
  { href: "/dashboard/admin/reviews", label: "Reviews", icon: <MessageSquare className="h-4 w-4" /> },
];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    apiFetch<{ data: any }>("/api/dashboard/admin").then((res) => setStats(res.data)).catch(() => {});
  }, []);

  return (
    <DashboardShell title="Admin Dashboard" allowedRoles={["admin"]} navItems={adminNavItems}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Users", value: stats?.totalUsers ?? 0 },
          { label: "Total Sellers", value: stats?.totalSellers ?? 0 },
          { label: "Pending Approvals", value: stats?.pendingApprovals ?? 0 },
          { label: "Gross Revenue", value: formatPrice(stats?.grossRevenue ?? 0) },
        ].map((c) => (
          <Card key={c.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium uppercase text-slate-500">{c.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-extrabold text-slate-900">{c.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader><CardTitle>Monthly Revenue</CardTitle></CardHeader>
        <CardContent className="h-72">
          {stats?.monthlyRevenue?.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="revenue" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">No revenue data yet.</div>
          )}
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
