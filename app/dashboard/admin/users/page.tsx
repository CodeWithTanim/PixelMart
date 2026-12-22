"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Loader2, X } from "lucide-react";
import { toast } from "sonner";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState<any | null>(null);

  const load = () => {
    setLoading(true);
    apiFetch<{ data: any[] }>("/api/users")
      .then((res) => setUsers(res.data || []))
      .catch((err) => toast.error(err.message || "Failed to load users."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const changeRole = async (id: string, role: string, name: string) => {
    if (!window.confirm(`Change role of "${name}" to ${role}?`)) return;
    try {
      await apiFetch(`/api/users/${id}/role`, { method: "PATCH", body: JSON.stringify({ role }) });
      toast.success("Role updated.");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const toggleStatus = async (id: string, currentStatus: string, name: string) => {
    const next = currentStatus === "blocked" ? "active" : "blocked";
    if (!window.confirm(`Are you sure you want to ${next === "blocked" ? "block" : "unblock"} "${name}"?`)) return;
    try {
      await apiFetch(`/api/users/${id}/status`, { method: "PATCH", body: JSON.stringify({ status: next }) });
      toast.success(`User ${next}.`);
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const toggleVerify = async (id: string) => {
    try {
      const res = await apiFetch<{ message: string }>(`/api/users/${id}/verify`, { method: "PATCH" });
      toast.success(res.message);
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const filtered = users.filter((u) => {
    const q = search.trim().toLowerCase();
    const matchSearch = !q || (u.name || "").toLowerCase().includes(q) || (u.email || "").toLowerCase().includes(q);
    const matchRole = roleFilter === "all" || (u.role || "buyer") === roleFilter;
    const matchStatus = statusFilter === "all" || (u.status || "active") === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  return (
    <DashboardShell title="User Management" allowedRoles={["admin"]} navItems={adminNavItems}>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
        <div className="flex gap-2">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="h-10 rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
          >
            <option value="all">All Roles</option>
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
            <option value="admin">Admin</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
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
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Registered</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length === 0 ? (
                  <tr><td colSpan={6} className="p-6 text-center text-[#55554F]">No users found.</td></tr>
                ) : (
                  filtered.map((u) => (
                    <tr key={u._id}>
                      <td className="p-4 font-semibold">{u.name}</td>
                      <td className="p-4 text-[#55554F]">{u.email}</td>
                      <td className="p-4">
                        <select
                          value={u.role || "buyer"}
                          onChange={(e) => changeRole(u._id, e.target.value, u.name)}
                          className="rounded-lg border border-[#D8D0C2] px-2 py-1 text-xs"
                        >
                          <option value="buyer">buyer</option>
                          <option value="seller">seller</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                      <td className="p-4">
                        <Badge variant={u.status === "blocked" ? "destructive" : "success"}>
                          {u.status || "active"}
                        </Badge>
                      </td>
                      <td className="p-4 text-[#55554F]">
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}
                      </td>
                      <td className="p-4 flex items-center gap-2">
                        <Button size="icon" variant="ghost" title="View Details" onClick={() => setSelectedUser(u)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        {u.role === "seller" && (
                          <Button size="sm" variant="outline" onClick={() => toggleVerify(u._id)}>
                            {u.isVerifiedSeller ? "Unverify" : "Verify"}
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant={u.status === "blocked" ? "outline" : "destructive"}
                          onClick={() => toggleStatus(u._id, u.status || "active", u.name)}
                        >
                          {u.status === "blocked" ? "Unblock" : "Block"}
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

      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#25251F]">User Details</h2>
              <button onClick={() => setSelectedUser(null)} className="text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>
            <p className="text-sm"><strong>Name:</strong> {selectedUser.name}</p>
            <p className="text-sm"><strong>Email:</strong> {selectedUser.email}</p>
            <p className="text-sm"><strong>Role:</strong> {selectedUser.role || "buyer"}</p>
            <p className="text-sm"><strong>Status:</strong> {selectedUser.status || "active"}</p>
            {selectedUser.storeName && <p className="text-sm"><strong>Store:</strong> {selectedUser.storeName}</p>}
            {selectedUser.bio && <p className="text-sm"><strong>Bio:</strong> {selectedUser.bio}</p>}
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
