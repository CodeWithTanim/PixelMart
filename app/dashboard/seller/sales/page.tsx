"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { sellerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function SellerSalesPage() {
  const [sales, setSales] = useState<any[]>([]);

  useEffect(() => {
    apiFetch<{ data: any[] }>("/api/orders/seller/sales")
      .then((res) => setSales(res.data || []))
      .catch(() => {});
  }, []);

  const exportCsv = () => {
    const header = "Order ID,Product,Date,Gross Sale,Commission (10%),Net Earnings (90%)";
    const rows = sales.map((s) =>
      `${s.orderId},"${s.productName}",${new Date(s.purchaseDate).toLocaleDateString()},${s.grossSale},${s.commission},${s.netEarnings}`
    );
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pixelmart-seller-sales.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardShell title="Sales History" allowedRoles={["seller"]} navItems={sellerNavItems}>
      {sales.length > 0 && (
        <div className="mb-4 flex justify-end">
          <Button variant="outline" size="sm" onClick={exportCsv}>
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        </div>
      )}
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#D8D0C2] bg-[#F4F0E8] text-xs uppercase text-[#55554F]">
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
                <tr><td colSpan={6} className="p-6 text-center text-[#55554F]">No sales recorded yet.</td></tr>
              ) : (
                sales.map((s, idx) => (
                  <tr key={idx}>
                    <td className="p-4 font-semibold">{s.orderId}</td>
                    <td className="p-4">{s.productName}</td>
                    <td className="p-4 text-[#55554F]">{new Date(s.purchaseDate).toLocaleDateString()}</td>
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
