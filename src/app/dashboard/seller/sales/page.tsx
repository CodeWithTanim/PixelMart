"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { sellerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

export default function SellerSalesPage() {
  const [sales, setSales] = useState<any[]>([]);

  useEffect(() => {
    apiFetch<{ data: any[] }>("/api/orders/seller/sales")
      .then((res) => setSales(res.data || []))
      .catch(() => {});
  }, []);

  return (
    <DashboardShell title="Sales History" allowedRoles={["seller", "admin"]} navItems={sellerNavItems}>
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Product</th>
                <th className="p-4">Date</th>
                <th className="p-4">Gross Sale</th>
                <th className="p-4">Commission (10%)</th>
                <th className="p-4">Net Earnings (90%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sales.length === 0 ? (
                <tr><td colSpan={6} className="p-6 text-center text-slate-500">No sales recorded yet.</td></tr>
              ) : (
                sales.map((s, idx) => (
                  <tr key={idx}>
                    <td className="p-4 font-semibold">{s.orderId}</td>
                    <td className="p-4">{s.productName}</td>
                    <td className="p-4 text-slate-500">{new Date(s.purchaseDate).toLocaleDateString()}</td>
                    <td className="p-4">{formatPrice(s.grossSale)}</td>
                    <td className="p-4 text-rose-600">-{formatPrice(s.commission)}</td>
                    <td className="p-4 font-bold text-emerald-600">{formatPrice(s.netEarnings)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
