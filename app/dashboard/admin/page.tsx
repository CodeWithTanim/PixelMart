"use client";

import { useEffect, useState } from "react";
import { LayoutDashboard, Users, Store, Package, ShoppingCart, CreditCard, MessageSquare, Layers, Image as ImageIcon, Settings, Mail, Tag, Loader2 } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export const adminNavItems = [
  { href: "/dashboard/admin", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
  { href: "/dashboard/admin/users", label: "Users", icon: <Users className="h-4 w-4" /> },
  { href: "/dashboard/admin/sellers", label: "Seller Apps", icon: <Store className="h-4 w-4" /> },
  { href: "/dashboard/admin/products", label: "Products", icon: <Package className="h-4 w-4" /> },
  { href: "/dashboard/admin/categories", label: "Categories", icon: <Layers className="h-4 w-4" /> },
  { href: "/dashboard/admin/orders", label: "Orders", icon: <ShoppingCart className="h-4 w-4" /> },
  { href: "/dashboard/admin/payments", label: "Payments", icon: <CreditCard className="h-4 w-4" /> },
  { href: "/dashboard/admin/coupons", label: "Coupons", icon: <Tag className="h-4 w-4" /> },
  { href: "/dashboard/admin/reviews", label: "Reviews", icon: <MessageSquare className="h-4 w-4" /> },
  { href: "/dashboard/admin/messages", label: "Messages", icon: <Mail className="h-4 w-4" /> },
  { href: "/dashboard/admin/slides", label: "Hero Slides", icon: <ImageIcon className="h-4 w-4" /> },
  { href: "/dashboard/admin/settings", label: "Site Settings", icon: <Settings className="h-4 w-4" /> },
];

const COLORS = ["#515A38", "#7c3aed", "#10b981", "#f59e0b", "#ec4899", "#06b6d4"];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: any }>("/api/dashboard/admin")
      .then((res) => setStats(res.data))
      .catch((err) => toast.error(err.message || "Failed to load admin statistics."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardShell title="Admin Dashboard" allowedRoles={["admin"]} navItems={adminNavItems}>
      {loading ? (
        <div className="flex items-center justify-center p-12">
          <Loader2 className="h-7 w-7 animate-spin text-[#515A38]" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total Users", value: stats?.totalUsers ?? 0 },
              { label: "Total Sellers", value: stats?.totalSellers ?? 0 },
              { label: "Total Buyers", value: stats?.totalBuyers ?? 0 },
              { label: "Total Products", value: stats?.totalProducts ?? 0 },
              { label: "Pending Approvals", value: stats?.pendingApprovals ?? 0 },
              { label: "Total Orders", value: stats?.totalOrders ?? 0 },
              { label: "Verified Gross Revenue", value: formatPrice(stats?.grossRevenue ?? 0) },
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
            <Card className="lg:col-span-2">
              <CardHeader><CardTitle>User Registration Statistics</CardTitle></CardHeader>
              <CardContent className="h-72">
                {stats?.userRegistrations?.length ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.userRegistrations}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" fontSize={12} />
                      <YAxis fontSize={12} allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="users" name="New Users" fill="#7c3aed" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-slate-400">No registration data yet.</div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>Monthly Sales & Revenue</CardTitle></CardHeader>
              <CardContent className="h-72">
                {stats?.monthlyRevenue?.length ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.monthlyRevenue}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" fontSize={12} />
                      <YAxis fontSize={12} />
                      <Tooltip />
                      <Bar dataKey="sales" name="Sales" fill="#10b981" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="revenue" name="Revenue ($)" fill="#515A38" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-slate-400">No sales/revenue data yet.</div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Product Category Distribution</CardTitle></CardHeader>
              <CardContent className="h-72">
                {stats?.categoryDistribution?.length ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={stats.categoryDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                        {stats.categoryDistribution.map((_: any, idx: number) => (
                          <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-slate-400">No category data yet.</div>
                )}
              </CardContent>
            </Card>
            <Card className="lg:col-span-2">
              <CardHeader><CardTitle>User Registration Statistics</CardTitle></CardHeader>
              <CardContent className="h-72">
                {stats?.userRegistrations?.length ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.userRegistrations}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" fontSize={12} />
                      <YAxis fontSize={12} allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="users" name="New Users" fill="#7c3aed" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-slate-400">No registration data yet.</div>
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </DashboardShell>
  );
}
