"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ChangePasswordCard } from "@/components/dashboard/ChangePasswordCard";
import { buyerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function BuyerProfilePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiFetch<{ data: any }>("/api/users/me").then((res) => {
      const u = res.data;
      if (u) {
        setName(u.name || "");
        setEmail(u.email || "");
        setImage(u.image || "");
        setPhone(u.phone || "");
        setBio(u.bio || "");
      }
    }).catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/api/users/me", {
        method: "PATCH",
        body: JSON.stringify({ name, image, phone, bio }),
      });
      toast.success("Profile updated!");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell title="My Profile" allowedRoles={["buyer"]} navItems={buyerNavItems}>
      <Card className="max-w-xl">
        <CardContent className="p-6">
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Email (Read-only)</label>
              <Input value={email} disabled />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Profile Image URL</label>
              <Input value={image} onChange={(e) => setImage(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Phone</label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Bio</label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-lg border border-[#D8D0C2] p-3 text-sm"
              />
            </div>
            <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save Changes"}</Button>
          </form>
        </CardContent>
      </Card>
      <div className="mt-6">
        <ChangePasswordCard />
      </div>
    </DashboardShell>
  );
}
