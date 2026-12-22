"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, EyeOff, Check, X, Archive, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [rejectTarget, setRejectTarget] = useState<Product | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const load = () => {
    setLoading(true);
    apiFetch<{ data: Product[] }>("/api/products/admin/all")
      .then((res) => setProducts(res.data || []))
      .catch((err) => toast.error(err.message || "Failed to load products."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string, reason = "") => {
    try {
      await apiFetch(`/api/products/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, rejectionReason: reason }),
      });
      toast.success(`Product ${status}.`);
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleRejectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectTarget || !rejectionReason.trim()) {
      toast.error("Rejection reason is required.");
      return;
    }
    await updateStatus(rejectTarget._id, "rejected", rejectionReason.trim());
    setRejectTarget(null);
    setRejectionReason("");
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Permanently delete "${name}"?`)) return;
    try {
      await apiFetch(`/api/products/admin/${id}`, { method: "DELETE" });
      toast.success("Product permanently deleted.");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const filtered = products.filter((p) => {
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.sellerName.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  return (
    <DashboardShell title="Product Management" allowedRoles={["admin"]} navItems={adminNavItems}>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          placeholder="Search by product or seller name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="archived">Archived</option>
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
                  <th className="p-4">Product</th>
                  <th className="p-4">Seller</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Submitted</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length === 0 ? (
                  <tr><td colSpan={7} className="p-6 text-center text-[#55554F]">No matching products found.</td></tr>
                ) : (
                  filtered.map((p) => (
                    <tr key={p._id}>
                      <td className="p-4 font-semibold text-[#25251F]">{p.name}</td>
                      <td className="p-4 text-[#55554F]">{p.sellerName}</td>
                      <td className="p-4">{p.category}</td>
                      <td className="p-4">{formatPrice(p.price)}</td>
                      <td className="p-4">
                        <Badge variant={p.status === "approved" ? "success" : p.status === "rejected" ? "destructive" : "warning"}>
                          {p.status}
                        </Badge>
                      </td>
                      <td className="p-4 text-[#55554F]">{new Date(p.createdAt).toLocaleDateString()}</td>
                      <td className="p-4 flex items-center gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          title={p.status === "approved" ? "Unpublish" : "Publish"}
                          onClick={() => updateStatus(p._id, p.status === "approved" ? "archived" : "approved")}
                        >
                          {p.status === "approved" ? (
                            <Eye className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <EyeOff className="h-4 w-4 text-[#55554F]" />
                          )}
                        </Button>
                        <Button size="icon" variant="ghost" title="Approve" onClick={() => updateStatus(p._id, "approved")}>
                          <Check className="h-4 w-4 text-emerald-600" />
                        </Button>
                        <Button size="icon" variant="ghost" title="Reject" onClick={() => { setRejectTarget(p); setRejectionReason(""); }}>
                          <X className="h-4 w-4 text-rose-600" />
                        </Button>
                        <Button size="icon" variant="ghost" title="Archive" onClick={() => updateStatus(p._id, "archived")}>
                          <Archive className="h-4 w-4 text-amber-600" />
                        </Button>
                        <Button size="icon" variant="ghost" title="Delete" onClick={() => handleDelete(p._id, p.name)}>
                          <Trash2 className="h-4 w-4 text-rose-500" />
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

      {rejectTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-[#25251F]">Reject Product</h2>
            <p className="mt-1 text-xs text-[#55554F]">Provide a clear reason for rejecting &ldquo;{rejectTarget.name}&rdquo;.</p>
            <form onSubmit={handleRejectSubmit} className="mt-4 space-y-3">
              <textarea
                rows={3}
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Enter rejection reason..."
                className="w-full rounded-lg border border-[#D8D0C2] p-3 text-sm"
                required
              />
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setRejectTarget(null)}>Cancel</Button>
                <Button type="submit" variant="destructive">Confirm Reject</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
