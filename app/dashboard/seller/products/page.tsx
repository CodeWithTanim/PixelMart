"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { sellerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { Category, Product } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, PlusCircle, Eye, EyeOff, Pencil, Loader2, X } from "lucide-react";
import { toast } from "sonner";

export default function SellerProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);

  const [editForm, setEditForm] = useState({
    name: "",
    category: "",
    shortDescription: "",
    fullDescription: "",
    thumbnail: "",
    previewImages: "",
    price: "",
    discountPrice: "",
    tags: "",
    fileType: "",
    fileSize: "",
  });

  const load = () => {
    setLoading(true);
    apiFetch<{ data: Product[] }>("/api/products/seller/my")
      .then((res) => setProducts(res.data || []))
      .catch((err) => toast.error(err.message || "Failed to load products."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    apiFetch<{ data: Category[] }>("/api/categories").then((res) => setCategories(res.data || [])).catch(() => {});
  }, []);

  const openEdit = (p: Product) => {
    setEditing(p);
    setEditForm({
      name: p.name,
      category: p.category,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      thumbnail: p.thumbnail,
      previewImages: Array.isArray(p.previewImages) ? p.previewImages.join(", ") : "",
      price: String(p.price),
      discountPrice: p.discountPrice != null ? String(p.discountPrice) : "",
      tags: Array.isArray(p.tags) ? p.tags.join(", ") : String(p.tags || ""),
      fileType: p.fileType,
      fileSize: p.fileSize,
    });
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await apiFetch(`/api/products/${editing._id}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: editForm.name,
          category: editForm.category,
          shortDescription: editForm.shortDescription,
          fullDescription: editForm.fullDescription,
          thumbnail: editForm.thumbnail,
          previewImages: editForm.previewImages.split(",").map((s) => s.trim()).filter(Boolean),
          price: Number(editForm.price),
          discountPrice: editForm.discountPrice ? Number(editForm.discountPrice) : null,
          tags: editForm.tags.split(",").map((t) => t.trim()).filter(Boolean),
          fileType: editForm.fileType,
          fileSize: editForm.fileSize,
        }),
      });
      toast.success("Product updated (important changes require re-approval).");
      setEditing(null);
      load();
    } catch (err: any) {
      toast.error(err.message || "Failed to update product.");
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (p: Product) => {
    if (p.status === "pending" || p.status === "rejected") {
      toast.info("Only approved or archived products can be published/unpublished.");
      return;
    }
    const nextStatus = p.status === "approved" ? "archived" : "approved";
    try {
      await apiFetch(`/api/products/${p._id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
      });
      toast.success(nextStatus === "approved" ? "Product published!" : "Product unpublished (archived).");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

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
    <DashboardShell title="My Products" allowedRoles={["seller"]} navItems={sellerNavItems}>
      <div className="mb-4 flex justify-end">
        <Link href="/dashboard/seller/products/add">
          <Button>
            <PlusCircle className="h-4 w-4" /> Add New Product
          </Button>
        </Link>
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
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Sales</th>
                  <th className="p-4">Rating</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Created</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.length === 0 ? (
                  <tr><td colSpan={8} className="p-6 text-center text-[#55554F]">No products yet.</td></tr>
                ) : (
                  products.map((p) => (
                    <tr key={p._id}>
                      <td className="p-4">
                        <p className="font-bold text-[#25251F]">{p.name}</p>
                        {p.status === "rejected" && p.rejectionReason && (
                          <p className="text-xs text-rose-600">Reason: {p.rejectionReason}</p>
                        )}
                      </td>
                      <td className="p-4">{p.category}</td>
                      <td className="p-4 font-semibold">{formatPrice(p.discountPrice ?? p.price)}</td>
                      <td className="p-4">{p.totalSales}</td>
                      <td className="p-4">{p.averageRating > 0 ? p.averageRating.toFixed(1) : "—"}</td>
                      <td className="p-4">
                        <Badge variant={p.status === "approved" ? "success" : p.status === "rejected" ? "destructive" : "warning"}>
                          {p.status}
                        </Badge>
                      </td>
                      <td className="p-4 text-[#55554F]">{new Date(p.createdAt).toLocaleDateString()}</td>
                      <td className="p-4 flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          title={p.status === "approved" ? "Unpublish Product" : "Publish Product"}
                          onClick={() => handleTogglePublish(p)}
                        >
                          {p.status === "approved" ? (
                            <Eye className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <EyeOff className="h-4 w-4 text-[#55554F]" />
                          )}
                        </Button>
                        <Button variant="ghost" size="icon" title="Edit Product" onClick={() => openEdit(p)}>
                          <Pencil className="h-4 w-4 text-[#515A38]" />
                        </Button>
                        <Button variant="ghost" size="icon" title="Archive" onClick={() => handleArchive(p._id)}>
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

      {/* Full Edit Product Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#25251F]">Edit Product</h2>
              <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="space-y-3">
              <Input placeholder="Product Name" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} required />
              <select
                value={editForm.category}
                onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                className="h-10 w-full rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
              >
                {categories.map((c) => <option key={c._id} value={c.name}>{c.name}</option>)}
              </select>
              <Input placeholder="Short Description" value={editForm.shortDescription} onChange={(e) => setEditForm({ ...editForm, shortDescription: e.target.value })} required />
              <textarea
                rows={3}
                placeholder="Full Description"
                value={editForm.fullDescription}
                onChange={(e) => setEditForm({ ...editForm, fullDescription: e.target.value })}
                className="w-full rounded-lg border border-[#D8D0C2] p-3 text-sm"
                required
              />
              <Input placeholder="Thumbnail URL" value={editForm.thumbnail} onChange={(e) => setEditForm({ ...editForm, thumbnail: e.target.value })} required />
              <Input placeholder="Preview Image URLs (comma separated)" value={editForm.previewImages} onChange={(e) => setEditForm({ ...editForm, previewImages: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <Input type="number" placeholder="Price ($)" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} required />
                <Input type="number" placeholder="Discount Price ($)" value={editForm.discountPrice} onChange={(e) => setEditForm({ ...editForm, discountPrice: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="File Type" value={editForm.fileType} onChange={(e) => setEditForm({ ...editForm, fileType: e.target.value })} required />
                <Input placeholder="File Size" value={editForm.fileSize} onChange={(e) => setEditForm({ ...editForm, fileSize: e.target.value })} required />
              </div>
              <Input placeholder="Tags (comma separated)" value={editForm.tags} onChange={(e) => setEditForm({ ...editForm, tags: e.target.value })} />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
                <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save Changes"}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
