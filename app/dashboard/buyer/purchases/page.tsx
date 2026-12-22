"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { buyerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Order } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function BuyerPurchasesPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    apiFetch<{ data: Order[] }>("/api/orders/my")
      .then((res) => setOrders(res.data || []))
      .catch(() => {});
  }, []);

  const downloadInvoice = (order: Order) => {
    const lines = [
      `PIXELMART ORDER INVOICE`,
      `=======================`,
      `Order ID: ${order.orderId}`,
      `Transaction ID: ${order.transactionId}`,
      `Date: ${new Date(order.createdAt).toLocaleString()}`,
      `Buyer: ${order.buyerName} (${order.buyerEmail})`,
      `Payment Gateway: ${order.paymentGateway}`,
      `Payment Status: ${order.paymentStatus.toUpperCase()}`,
      ``,
      `Items:`,
      ...order.items.map((i, idx) => `${idx + 1}. ${i.productName} - ${formatPrice(i.price)}`),
      ``,
      `Subtotal: ${formatPrice(order.subtotal)}`,
      `Discount: -${formatPrice(order.discount)}`,
      `Total Paid: ${formatPrice(order.totalAmount)}`,
    ].join("\n");
    const blob = new Blob([lines], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${order.orderId}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const filteredOrders = orders.filter((o) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      o.orderId.toLowerCase().includes(q) ||
      o.items.some((i) => i.productName.toLowerCase().includes(q))
    );
  });

  return (
    <DashboardShell title="My Purchases" allowedRoles={["buyer"]} navItems={buyerNavItems}>
      <div className="mb-4 max-w-sm">
        <Input
          placeholder="Search by Order ID or Product Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#D8D0C2] bg-[#F4F0E8] text-xs uppercase text-[#55554F]">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Products</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
                <th className="p-4">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8D0C2]/50">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-[#55554F]">No matching orders found.</td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order._id}>
                    <td className="p-4 font-semibold text-[#25251F]">{order.orderId}</td>
                    <td className="p-4">{order.items.map((i) => i.productName).join(", ")}</td>
                    <td className="p-4 text-[#55554F]">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="p-4 font-bold">{formatPrice(order.totalAmount)}</td>
                    <td className="p-4"><Badge variant="success">{order.paymentStatus}</Badge></td>
                    <td className="p-4"><Badge>{order.orderStatus}</Badge></td>
                    <td className="p-4">
                      <Button size="sm" variant="outline" onClick={() => downloadInvoice(order)}>
                        <FileText className="h-3.5 w-3.5" /> Invoice
                      </Button>
                    </td>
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
