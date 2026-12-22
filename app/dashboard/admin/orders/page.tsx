"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Order } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Eye, Loader2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ totalCount: 0, currentPage: 1, totalPages: 1, pageSize: 10 });
  const [selected, setSelected] = useState<Order | null>(null);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: "10" });
    if (search.trim()) params.set("search", search.trim());
    if (status !== "all") params.set("status", status);

    apiFetch<{ data: Order[]; pagination: typeof pagination }>(`/api/orders/admin/all?${params.toString()}`)
      .then((res) => {
        setOrders(res.data || []);
        if (res.pagination) setPagination(res.pagination);
      })
      .catch((err) => toast.error(err.message || "Failed to load orders."))
      .finally(() => setLoading(false));
  }, [search, status, page]);

  return (
    <DashboardShell title="Order Management" allowedRoles={["admin"]} navItems={adminNavItems}>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          placeholder="Search by Order ID or Buyer Email..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="max-w-sm"
        />
        <select
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          className="h-10 rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center p-10">
              <Loader2 className="h-6 w-6 animate-spin text-[#515A38]" />
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#D8D0C2] bg-[#F4F0E8] text-xs uppercase text-[#55554F]">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Buyer</th>
                  <th className="p-4">Products</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.length === 0 ? (
                  <tr><td colSpan={7} className="p-6 text-center text-[#55554F]">No orders found.</td></tr>
                ) : (
                  orders.map((o) => (
                    <tr key={o._id}>
                      <td className="p-4 font-semibold">{o.orderId}</td>
                      <td className="p-4">
                        <p className="font-medium text-[#25251F]">{o.buyerName}</p>
                        <p className="text-xs text-[#55554F]">{o.buyerEmail}</p>
                      </td>
                      <td className="p-4 text-xs text-slate-600">{o.items.map((i) => i.productName).join(", ")}</td>
                      <td className="p-4 font-bold">{formatPrice(o.totalAmount)}</td>
                      <td className="p-4"><Badge>{o.orderStatus}</Badge></td>
                      <td className="p-4 text-[#55554F]">{new Date(o.createdAt).toLocaleDateString()}</td>
                      <td className="p-4">
                        <Button size="icon" variant="ghost" onClick={() => setSelected(o)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>

      {pagination.totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            <ChevronLeft className="h-4 w-4" /> Prev
          </Button>
          <span className="text-sm text-slate-600">Page {pagination.currentPage} of {pagination.totalPages}</span>
          <Button size="sm" variant="outline" disabled={page >= pagination.totalPages} onClick={() => setPage((p) => p + 1)}>
            Next <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#25251F]">Order {selected.orderId}</h2>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>
            <p className="text-sm"><strong>Buyer:</strong> {selected.buyerName} ({selected.buyerEmail})</p>
            <p className="text-sm"><strong>Payment:</strong> {selected.paymentGateway} • <Badge variant="success">{selected.paymentStatus}</Badge></p>
            <div className="border-t border-slate-100 pt-2">
              <p className="text-xs font-semibold uppercase text-[#55554F] mb-1">Purchased Items</p>
              {selected.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm py-1">
                  <span>{item.productName}</span>
                  <span className="font-semibold">{formatPrice(item.price)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-100 pt-2 flex justify-between font-bold text-[#25251F]">
              <span>Total</span>
              <span>{formatPrice(selected.totalAmount)}</span>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
