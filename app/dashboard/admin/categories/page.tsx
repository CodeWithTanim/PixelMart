"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, PlusCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);

  const load = () => {
    setLoading(true);
    apiFetch<{ data: any[] }>("/api/categories?all=true")
      .then((res) => setCategories(res.data || []))
      .catch((err) => toast.error(err.message || "Failed to load categories."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCreating(true);
    try {
      await apiFetch("/api/categories", {
        method: "POST",
        body: JSON.stringify({ name: name.trim(), description: description.trim() }),
      });
      toast.success("Category created.");
      setName("");
      setDescription("");
      load();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setCreating(false);
    }
  };

  const toggleStatus = async (cat: any) => {
    const next = cat.isActive === false ? "active" : "inactive";
    try {
      await apiFetch(`/api/categories/${cat._id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: next }),
      });
      toast.success(`Category ${next}.`);
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (id: string, catName: string) => {
    if (!window.confirm(`Delete category "${catName}"?`)) return;
    try {
      await apiFetch(`/api/categories/${id}`, { method: "DELETE" });
      toast.success("Category deleted.");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardShell title="Category Management" allowedRoles={["admin"]} navItems={adminNavItems}>
      <Card className="mb-6">
        <CardContent className="p-6">
          <h2 className="mb-3 text-lg font-bold text-[#25251F]">Add New Category</h2>
          <form onSubmit={handleCreate} className="flex flex-col gap-3 sm:flex-row">
            <Input placeholder="Category Name *" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input placeholder="Short Description" value={description} onChange={(e) => setDescription(e.target.value)} />
            <Button type="submit" disabled={creating} className="shrink-0">
              <PlusCircle className="h-4 w-4" /> {creating ? "Adding..." : "Add Category"}
            </Button>
          </form>
        </CardContent>
      </Card>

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
                  <th className="p-4">Name</th>
                  <th className="p-4">Slug</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8D0C2]/50">
                {categories.map((c) => (
                  <tr key={c._id}>
                    <td className="p-4 font-semibold text-[#25251F]">{c.name}</td>
                    <td className="p-4 text-[#55554F]">{c.slug}</td>
                    <td className="p-4">
                      <Badge variant={c.isActive === false ? "warning" : "success"}>
                        {c.isActive === false ? "inactive" : "active"}
                      </Badge>
                    </td>
                    <td className="p-4 flex items-center gap-2">
                      <Button size="sm" variant="outline" onClick={() => toggleStatus(c)}>
                        {c.isActive === false ? "Activate" : "Deactivate"}
                      </Button>
                      <Button size="icon" variant="ghost" onClick={() => handleDelete(c._id, c.name)}>
                        <Trash2 className="h-4 w-4 text-rose-500" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
