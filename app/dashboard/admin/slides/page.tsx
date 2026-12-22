"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ImageUploadInput } from "@/components/ui/image-upload";
import { Trash2, Pencil, PlusCircle, Loader2, X } from "lucide-react";
import { toast } from "sonner";

export default function AdminSlidesPage() {
  const [slides, setSlides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ category: "Website Templates", title: "", subtitle: "", image: "" });
  const [editing, setEditing] = useState<any | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    apiFetch<{ data: any[] }>("/api/slides")
      .then((res) => setSlides(res.data || []))
      .catch((err) => toast.error(err.message || "Failed to load slides."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/api/slides", { method: "POST", body: JSON.stringify(form) });
      toast.success("Slide added!");
      setForm({ category: "Website Templates", title: "", subtitle: "", image: "" });
      load();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await apiFetch(`/api/slides/${editing._id}`, {
        method: "PATCH",
        body: JSON.stringify({
          category: editing.category,
          title: editing.title,
          subtitle: editing.subtitle,
          image: editing.image,
        }),
      });
      toast.success("Slide updated!");
      setEditing(null);
      load();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this slide?")) return;
    try {
      await apiFetch(`/api/slides/${id}`, { method: "DELETE" });
      toast.success("Slide deleted.");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardShell title="Hero Slides Management" allowedRoles={["admin"]} navItems={adminNavItems}>
      <Card className="mb-6">
        <CardContent className="p-6">
          <h2 className="mb-3 text-lg font-bold text-[#25251F]">Add New Hero Slide</h2>
          <form onSubmit={handleCreate} className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Input placeholder="Category (e.g. Website Templates)" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
              <Input placeholder="Slide Title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            </div>
            <Input placeholder="Subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
            <ImageUploadInput value={form.image} onChange={(url) => setForm({ ...form, image: url })} placeholder="Slide Image URL *" required />
            <Button type="submit" disabled={saving}>
              <PlusCircle className="h-4 w-4" /> {saving ? "Adding..." : "Add Slide"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {loading ? (
        <div className="flex items-center justify-center p-10"><Loader2 className="h-6 w-6 animate-spin text-[#515A38]" /></div>
      ) : slides.length === 0 ? (
        <Card><CardContent className="p-6 text-center text-sm text-[#55554F]">No custom slides in database yet (using built-in 16 default slides).</CardContent></Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {slides.map((s) => (
            <Card key={s._id} className="overflow-hidden">
              <img src={s.image} alt={s.title} className="aspect-[16/9] w-full object-cover" />
              <CardContent className="p-4">
                <p className="text-xs font-semibold uppercase text-[#515A38]">{s.category}</p>
                <h3 className="font-bold text-[#25251F]">{s.title}</h3>
                <p className="text-xs text-[#55554F] line-clamp-1">{s.subtitle}</p>
                <div className="mt-3 flex justify-end gap-2">
                  <Button size="icon" variant="ghost" onClick={() => setEditing(s)}><Pencil className="h-4 w-4 text-[#515A38]" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => handleDelete(s._id)}><Trash2 className="h-4 w-4 text-rose-500" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#25251F]">Edit Slide</h2>
              <button onClick={() => setEditing(null)}><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleUpdate} className="space-y-3">
              <Input value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} placeholder="Category" required />
              <Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="Title" required />
              <Input value={editing.subtitle} onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })} placeholder="Subtitle" />
              <ImageUploadInput value={editing.image} onChange={(url) => setEditing({ ...editing, image: url })} placeholder="Image URL" required />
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
