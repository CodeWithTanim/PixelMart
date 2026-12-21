"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { sellerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SellerEarningsPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    apiFetch<{ data: any }>("/api/dashboard/seller").then((res) => setStats(res.data)).catch(() => {});
  }, []);

  return (
    <DashboardShell title="Earnings Overview" allowedRoles={["seller", "admin"]} navItems={sellerNavItems}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-xs uppercase text-slate-500">Total Gross Sales</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-extrabold">{formatPrice(stats?.grossSales ?? 0)}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-xs uppercase text-slate-500">Platform Commission (10%)</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-extrabold text-rose-600">-{formatPrice(stats?.platformCommission ?? 0)}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-xs uppercase text-slate-500">Estimated Net Earnings (90%)</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-extrabold text-emerald-600">{formatPrice(stats?.netEarnings ?? 0)}</p></CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
