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
import { ImageUploadInput } from "@/components/ui/image-upload";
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
    previewImages: "",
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
          previewImages: form.previewImages.split(",").map((s) => s.trim()).filter(Boolean),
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
    <DashboardShell title="Add Digital Product" allowedRoles={["seller"]} navItems={sellerNavItems}>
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
              className="h-10 w-full rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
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
              className="w-full rounded-lg border border-[#D8D0C2] p-3 text-sm"
              required
            />
            <ImageUploadInput
              value={form.thumbnail}
              onChange={(url) => setForm({ ...form, thumbnail: url })}
              placeholder="Thumbnail Image URL *"
              required
            />
            <ImageUploadInput
              value={form.previewImages}
              onChange={(url) =>
                setForm((f) => ({
                  ...f,
                  previewImages: f.previewImages && url && !f.previewImages.includes(url) && !url.includes(",")
                    ? `${f.previewImages}, ${url}`
                    : url,
                }))
              }
              placeholder="Preview Image URLs (comma separated, optional)"
            />
            <div className="rounded-xl border border-[#D8D0C2] bg-[#F4F0E8] p-4 space-y-2.5">
              <label className="block text-sm font-medium text-[#25251F]">
                Digital Product File (.zip, .fig, .pdf, .svg, .pptx)
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-xl bg-[#515A38] px-4 text-sm font-semibold text-white hover:bg-[#3F472B]">
                  <span>Choose File</span>
                  <input
                    type="file"
                    accept=".zip,.fig,.pdf,.svg,.pptx,.rar,.psd,.ai"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      if (file.size > 50 * 1024 * 1024) {
                        toast.error("File size must be under 50 MB.");
                        return;
                      }
                      const ext = file.name.split(".").pop()?.toUpperCase() || "ZIP";
                      const sizeMb = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
                      setForm((f) => ({
                        ...f,
                        fileStorageKey: `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`,
                        fileType: ext,
                        fileSize: sizeMb,
                      }));
                      toast.success(`Selected "${file.name}" (${sizeMb})`);
                    }}
                    className="hidden"
                  />
                </label>
                <span className="text-sm text-[#55554F]">
                  {form.fileStorageKey ? form.fileStorageKey : "No file chosen"}
                </span>
              </div>
            </div>
            <Input
              placeholder="Private Digital File Key (auto-filled on upload) *"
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
