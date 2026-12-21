"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { sellerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, PlusCircle } from "lucide-react";
import { toast } from "sonner";

export default function SellerProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  const load = () => {
    apiFetch<{ data: Product[] }>("/api/products/seller/my")
      .then((res) => setProducts(res.data || []))
      .catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const handleArchive = async (id: string) => {
    try {
      await apiFetch(`/api/products/${id}`, { method: "DELETE" });
      toast.success("Product archived.");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardShell title="My Products" allowedRoles={["seller", "admin"]} navItems={sellerNavItems}>
      <div className="mb-4 flex justify-end">
        <Link href="/dashboard/seller/products/add">
          <Button>
            <PlusCircle className="h-4 w-4" /> Add New Product
          </Button>
        </Link>
      </div>
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Sales</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.length === 0 ? (
                <tr><td colSpan={6} className="p-6 text-center text-slate-500">No products yet.</td></tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id}>
                    <td className="p-4">
                      <p className="font-bold text-slate-900">{p.name}</p>
                      {p.status === "rejected" && p.rejectionReason && (
                        <p className="text-xs text-rose-600">Reason: {p.rejectionReason}</p>
                      )}
                    </td>
                    <td className="p-4">{p.category}</td>
                    <td className="p-4 font-semibold">{formatPrice(p.discountPrice ?? p.price)}</td>
                    <td className="p-4">{p.totalSales}</td>
                    <td className="p-4">
                      <Badge variant={p.status === "approved" ? "success" : p.status === "rejected" ? "destructive" : "warning"}>
                        {p.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <Button variant="ghost" size="icon" onClick={() => handleArchive(p._id)}>
                        <Trash2 className="h-4 w-4 text-rose-500" />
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
