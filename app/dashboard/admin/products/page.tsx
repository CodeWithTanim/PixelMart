"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  const load = () => {
    apiFetch<{ data: Product[] }>("/api/products/admin/all").then((res) => setProducts(res.data || [])).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    let rejectionReason = "";
    if (status === "rejected") {
      rejectionReason = window.prompt("Enter rejection reason:") || "";
      if (!rejectionReason.trim()) return;
    }
    try {
      await apiFetch(`/api/products/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, rejectionReason }),
      });
      toast.success(`Product ${status}.`);
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardShell title="Product Management" allowedRoles={["admin"]} navItems={adminNavItems}>
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Seller</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p._id}>
                  <td className="p-4 font-semibold">{p.name}</td>
                  <td className="p-4 text-slate-500">{p.sellerName}</td>
                  <td className="p-4">{formatPrice(p.price)}</td>
                  <td className="p-4">
                    <Badge variant={p.status === "approved" ? "success" : p.status === "rejected" ? "destructive" : "warning"}>
                      {p.status}
                    </Badge>
                  </td>
                  <td className="p-4 flex gap-2">
                    <Button size="sm" onClick={() => updateStatus(p._id, "approved")}>Approve</Button>
                    <Button size="sm" variant="destructive" onClick={() => updateStatus(p._id, "rejected")}>Reject</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
