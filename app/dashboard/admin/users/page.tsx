"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);

  const load = () => {
    apiFetch<{ data: any[] }>("/api/users").then((res) => setUsers(res.data || [])).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const changeRole = async (id: string, role: string) => {
    try {
      await apiFetch(`/api/users/${id}/role`, { method: "PATCH", body: JSON.stringify({ role }) });
      toast.success("Role updated.");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const toggleStatus = async (id: string, currentStatus: string) => {
    const next = currentStatus === "blocked" ? "active" : "blocked";
    try {
      await apiFetch(`/api/users/${id}/status`, { method: "PATCH", body: JSON.stringify({ status: next }) });
      toast.success(`User ${next}.`);
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardShell title="User Management" allowedRoles={["admin"]} navItems={adminNavItems}>
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u._id}>
                  <td className="p-4 font-semibold">{u.name}</td>
                  <td className="p-4 text-slate-500">{u.email}</td>
                  <td className="p-4">
                    <select
                      value={u.role || "buyer"}
                      onChange={(e) => changeRole(u._id, e.target.value)}
                      className="rounded-lg border border-slate-200 px-2 py-1 text-xs"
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
                  <td className="p-4">
                    <Button
                      size="sm"
                      variant={u.status === "blocked" ? "outline" : "destructive"}
                      onClick={() => toggleStatus(u._id, u.status || "active")}
                    >
                      {u.status === "blocked" ? "Unblock" : "Block"}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
