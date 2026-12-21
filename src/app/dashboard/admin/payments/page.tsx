"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Order } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function AdminPaymentsPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const q = search ? `?search=${encodeURIComponent(search)}` : "";
    apiFetch<{ data: Order[] }>(`/api/orders/admin/all${q}`).then((res) => setOrders(res.data || [])).catch(() => {});
  }, [search]);

  return (
    <DashboardShell title="Payment Management" allowedRoles={["admin"]} navItems={adminNavItems}>
      <div className="mb-4 max-w-sm">
        <Input placeholder="Search by Transaction ID..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4">Transaction ID</th>
                <th className="p-4">Order ID</th>
                <th className="p-4">Gateway</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="p-4 font-mono text-xs">{o.transactionId}</td>
                  <td className="p-4 font-semibold">{o.orderId}</td>
                  <td className="p-4 text-slate-500">{o.paymentGateway}</td>
                  <td className="p-4 font-bold">{formatPrice(o.totalAmount)}</td>
                  <td className="p-4"><Badge variant="success">{o.paymentStatus}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
