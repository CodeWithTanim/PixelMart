"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ChangePasswordCard } from "@/components/dashboard/ChangePasswordCard";
import { sellerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function SellerProfilePage() {
  const [name, setName] = useState("");
  const [storeName, setStoreName] = useState("");
  const [storeDescription, setStoreDescription] = useState("");
  const [image, setImage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiFetch<{ data: any }>("/api/users/me").then((res) => {
      const u = res.data;
      if (u) {
        setName(u.name || "");
        setStoreName(u.storeName || "");
        setStoreDescription(u.storeDescription || "");
        setImage(u.image || "");
      }
    }).catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/api/users/me", {
        method: "PATCH",
        body: JSON.stringify({ name, storeName, storeDescription, image }),
      });
      toast.success("Seller profile updated!");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell title="Seller Profile" allowedRoles={["seller"]} navItems={sellerNavItems}>
      <Card className="max-w-2xl">
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Display Name *</label>
              <Input placeholder="Display Name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Store Name</label>
              <Input placeholder="Store Name" value={storeName} onChange={(e) => setStoreName(e.target.value)} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Profile Image URL</label>
              <Input placeholder="https://..." value={image} onChange={(e) => setImage(e.target.value)} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Store Description</label>
              <textarea
                rows={4}
                placeholder="Describe your digital store..."
                value={storeDescription}
                onChange={(e) => setStoreDescription(e.target.value)}
                className="w-full rounded-xl border border-[#D8D0C2] bg-white p-3 text-base text-[#25251F] focus:outline-none focus:ring-2 focus:ring-[#515A38]"
              />
            </div>
            <Button type="submit" size="lg" disabled={saving}>{saving ? "Saving..." : "Save Profile"}</Button>
          </form>
        </CardContent>
      </Card>
      <div className="mt-6">
        <ChangePasswordCard />
      </div>
    </DashboardShell>
  );
}
