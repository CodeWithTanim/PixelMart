"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

export default function AdminSellersPage() {
  const [apps, setApps] = useState<any[]>([]);

  const load = () => {
    apiFetch<{ data: any[] }>("/api/seller-applications").then((res) => setApps(res.data || [])).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const review = async (id: string, status: "approved" | "rejected") => {
    let rejectionReason = "";
    if (status === "rejected") {
      rejectionReason = window.prompt("Enter rejection reason:") || "";
      if (!rejectionReason.trim()) return;
    }
    try {
      await apiFetch(`/api/seller-applications/${id}/review`, {
        method: "PATCH",
        body: JSON.stringify({ status, rejectionReason }),
      });
      toast.success(`Application ${status}.`);
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardShell title="Seller Applications" allowedRoles={["admin"]} navItems={adminNavItems}>
      <div className="space-y-4">
        {apps.length === 0 ? (
          <Card><CardContent className="p-6 text-sm text-slate-500">No seller applications found.</CardContent></Card>
        ) : (
          apps.map((app) => (
            <Card key={app._id}>
              <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900">{app.storeName}</h3>
                    <Badge variant={app.status === "approved" ? "success" : app.status === "rejected" ? "destructive" : "warning"}>
                      {app.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500">{app.userName} ({app.userEmail})</p>
                  <p className="mt-2 text-sm text-slate-600">{app.storeDescription}</p>
                </div>
                {app.status === "pending" && (
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => review(app._id, "approved")}>Approve</Button>
                    <Button size="sm" variant="destructive" onClick={() => review(app._id, "rejected")}>Reject</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </DashboardShell>
  );
}
