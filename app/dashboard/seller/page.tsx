"use client";

import { useEffect, useState } from "react";
import { LayoutDashboard, Package, PlusCircle, TrendingUp, DollarSign, Star, User, Tag } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, Legend, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const sellerNavItems = [
  { href: "/dashboard/seller", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/seller/products", label: "My Products", icon: <Package className="h-4 w-4" /> },
  { href: "/dashboard/seller/products/add", label: "Add Product", icon: <PlusCircle className="h-4 w-4" /> },
  { href: "/dashboard/seller/sales", label: "Sales", icon: <TrendingUp className="h-4 w-4" /> },
  { href: "/dashboard/seller/earnings", label: "Earnings", icon: <DollarSign className="h-4 w-4" /> },
  { href: "/dashboard/seller/coupons", label: "Coupons", icon: <Tag className="h-4 w-4" /> },
  { href: "/dashboard/seller/reviews", label: "Reviews", icon: <Star className="h-4 w-4" /> },
  { href: "/dashboard/seller/profile", label: "Profile", icon: <User className="h-4 w-4" /> },
];

export default function SellerDashboardPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    apiFetch<{ data: any }>("/api/dashboard/seller")
      .then((res) => setStats(res.data))
      .catch(() => {});
  }, []);

  return (
    <DashboardShell title="Seller Dashboard" allowedRoles={["seller"]} navItems={sellerNavItems}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Products", value: stats?.products?.total ?? 0 },
          { label: "Approved Products", value: stats?.products?.approved ?? 0 },
          { label: "Total Sales", value: stats?.totalSales ?? 0 },
          { label: "Net Earnings (90%)", value: formatPrice(stats?.netEarnings ?? 0) },
        ].map((c) => (
          <Card key={c.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium uppercase text-[#55554F]">{c.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-extrabold text-[#25251F]">{c.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Earnings</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            {stats?.monthlySales?.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.monthlySales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="earnings" fill="#515A38" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">
                No sales data yet.
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Sales Volume</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            {stats?.monthlySales?.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.monthlySales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} allowDecimals={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="sales" stroke="#536236" fill="#A3B87A" fillOpacity={0.35} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">
                No sales volume yet.
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Product Status Overview</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            {stats?.totalProducts ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: "Approved", value: stats.approvedProducts || 0 },
                      { name: "Pending / Archived", value: Math.max(0, (stats.totalProducts || 0) - (stats.approvedProducts || 0)) },
                    ]}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={4}
                  >
                    <Cell fill="#536236" />
                    <Cell fill="#D8D0C2" />
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">
                No products yet.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
