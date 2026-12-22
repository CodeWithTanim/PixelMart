"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

export default function AdminSettingsPage() {
  const [form, setForm] = useState({
    description: "A curated multi-vendor marketplace for website templates, UI kits, source code, and creative digital assets.",
    email: "support@pixelmart.dev",
    creatorEmail: "creators@pixelmart.dev",
    supportHours: "Sun–Thu, 9:00 AM – 6:00 PM (BST)",
    location: "Dhaka, Bangladesh",
    xUrl: "https://x.com",
    githubUrl: "https://github.com",
    copyright: `© ${new Date().getFullYear()} PixelMart Digital Marketplace. All rights reserved.`,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiFetch<{ data: any }>("/api/settings/footer")
      .then((res) => {
        if (res.data) {
          setForm((prev) => ({
            description: res.data.description || prev.description,
            email: res.data.email || prev.email,
            creatorEmail: res.data.creatorEmail || prev.creatorEmail,
            supportHours: res.data.supportHours || prev.supportHours,
            location: res.data.location || prev.location,
            xUrl: res.data.xUrl || prev.xUrl,
            githubUrl: res.data.githubUrl || prev.githubUrl,
            copyright: res.data.copyright || prev.copyright,
          }));
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/api/settings/footer", { method: "PATCH", body: JSON.stringify(form) });
      toast.success("Footer settings updated!");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell title="Footer & Site Settings" allowedRoles={["admin"]} navItems={adminNavItems}>
      <Card className="max-w-2xl">
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Footer Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-xl border border-[#D8D0C2] bg-white p-3 text-base text-[#25251F]"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Support Email</label>
                <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Location</label>
                <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Creator Team Email</label>
                <Input value={form.creatorEmail} onChange={(e) => setForm({ ...form, creatorEmail: e.target.value })} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Support Hours</label>
                <Input value={form.supportHours} onChange={(e) => setForm({ ...form, supportHours: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#25251F]">X (Twitter) URL</label>
                <Input value={form.xUrl} onChange={(e) => setForm({ ...form, xUrl: e.target.value })} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#25251F]">GitHub URL</label>
                <Input value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Copyright Text</label>
              <Input value={form.copyright} onChange={(e) => setForm({ ...form, copyright: e.target.value })} />
            </div>
            <Button type="submit" size="lg" disabled={saving}>
              {saving ? "Saving..." : "Save Footer Settings"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
