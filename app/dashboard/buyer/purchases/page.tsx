"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { buyerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Order } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function BuyerPurchasesPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    apiFetch<{ data: Order[] }>("/api/orders/my")
      .then((res) => setOrders(res.data || []))
      .catch(() => {});
  }, []);

  return (
    <DashboardShell title="My Purchases" allowedRoles={["buyer", "seller", "admin"]} navItems={buyerNavItems}>
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Products</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-500">No orders found.</td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order._id}>
                    <td className="p-4 font-semibold text-slate-900">{order.orderId}</td>
                    <td className="p-4">{order.items.map((i) => i.productName).join(", ")}</td>
                    <td className="p-4 text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="p-4 font-bold">{formatPrice(order.totalAmount)}</td>
                    <td className="p-4"><Badge variant="success">{order.paymentStatus}</Badge></td>
                    <td className="p-4"><Badge>{order.orderStatus}</Badge></td>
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
