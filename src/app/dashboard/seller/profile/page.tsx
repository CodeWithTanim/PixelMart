"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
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
    <DashboardShell title="Seller Profile" allowedRoles={["seller", "admin"]} navItems={sellerNavItems}>
      <Card className="max-w-xl">
        <CardContent className="p-6">
          <form onSubmit={handleSave} className="space-y-4">
            <Input placeholder="Display Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input placeholder="Store Name" value={storeName} onChange={(e) => setStoreName(e.target.value)} />
            <Input placeholder="Profile Image URL" value={image} onChange={(e) => setImage(e.target.value)} />
            <textarea
              rows={3}
              placeholder="Store Description"
              value={storeDescription}
              onChange={(e) => setStoreDescription(e.target.value)}
              className="w-full rounded-lg border border-slate-200 p-3 text-sm"
            />
            <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save Profile"}</Button>
          </form>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
