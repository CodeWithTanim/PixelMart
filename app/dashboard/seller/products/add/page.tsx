"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { sellerNavItems } from "../../page";
import { apiFetch } from "@/lib/api";
import { Category } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AddProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: "",
    shortDescription: "",
    fullDescription: "",
    thumbnail: "",
    fileStorageKey: "",
    price: "",
    discountPrice: "",
    tags: "",
    fileType: "ZIP",
    fileSize: "",
  });

  useEffect(() => {
    apiFetch<{ data: Category[] }>("/api/categories").then((res) => {
      const list = res.data || [];
      setCategories(list);
      if (list.length > 0) setForm((f) => ({ ...f, category: list[0].name }));
    }).catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiFetch("/api/products", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
        }),
      });
      toast.success("Product submitted for Admin approval!");
      router.push("/dashboard/seller/products");
    } catch (err: any) {
      toast.error(err.message || "Failed to add product.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardShell title="Add Digital Product" allowedRoles={["seller", "admin"]} navItems={sellerNavItems}>
      <Card className="max-w-2xl">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Product Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
            >
              {categories.map((c) => (
                <option key={c._id} value={c.name}>{c.name}</option>
              ))}
            </select>
            <Input
              placeholder="Short Description *"
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
              required
            />
            <textarea
              rows={4}
              placeholder="Full Description *"
              value={form.fullDescription}
              onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
              className="w-full rounded-lg border border-slate-200 p-3 text-sm"
              required
            />
            <Input
              type="url"
              placeholder="Thumbnail Image URL *"
              value={form.thumbnail}
              onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
              required
            />
            <Input
              placeholder="Private Digital File Key (e.g., my-template-v1.zip) *"
              value={form.fileStorageKey}
              onChange={(e) => setForm({ ...form, fileStorageKey: e.target.value })}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="number"
                placeholder="Regular Price ($) *"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
              <Input
                type="number"
                placeholder="Discount Price ($)"
                value={form.discountPrice}
                onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                placeholder="File Type (e.g., ZIP, FIG, PDF) *"
                value={form.fileType}
                onChange={(e) => setForm({ ...form, fileType: e.target.value })}
                required
              />
              <Input
                placeholder="File Size (e.g., 15.2 MB) *"
                value={form.fileSize}
                onChange={(e) => setForm({ ...form, fileSize: e.target.value })}
                required
              />
            </div>
            <Input
              placeholder="Tags (comma separated, e.g., nextjs, tailwind, saas)"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
            />
            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Product for Approval"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
