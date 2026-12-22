"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Loader2, X } from "lucide-react";
import { toast } from "sonner";

export default function AdminSellersPage() {
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<any | null>(null);
  const [rejectTarget, setRejectTarget] = useState<any | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const load = () => {
    setLoading(true);
    apiFetch<{ data: any[] }>("/api/seller-applications")
      .then((res) => setApps(res.data || []))
      .catch((err) => toast.error(err.message || "Failed to load applications."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const review = async (id: string, status: "approved" | "rejected", reason = "") => {
    try {
      await apiFetch(`/api/seller-applications/${id}/review`, {
        method: "PATCH",
        body: JSON.stringify({ status, rejectionReason: reason }),
      });
      toast.success(`Application ${status}.`);
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleRejectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectTarget || !rejectionReason.trim()) {
      toast.error("Rejection reason is required.");
      return;
    }
    await review(rejectTarget._id, "rejected", rejectionReason.trim());
    setRejectTarget(null);
    setRejectionReason("");
  };

  const filtered = apps.filter((a) => statusFilter === "all" || a.status === statusFilter);

  return (
    <DashboardShell title="Seller Applications" allowedRoles={["admin"]} navItems={adminNavItems}>
      <div className="mb-4 flex justify-end">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
        >
          <option value="all">All Applications</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {loading ? (
        <div className="flex items-center justify-center p-10">
          <Loader2 className="h-6 w-6 animate-spin text-[#515A38]" />
        </div>
      ) : filtered.length === 0 ? (
        <Card><CardContent className="p-6 text-center text-sm text-[#55554F]">No seller applications found.</CardContent></Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <Card key={app._id}>
              <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-[#25251F]">{app.storeName}</h3>
                    <Badge variant={app.status === "approved" ? "success" : app.status === "rejected" ? "destructive" : "warning"}>
                      {app.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#55554F]">
                    {app.userName} ({app.userEmail}) • Applied {new Date(app.createdAt).toLocaleDateString()}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2">{app.storeDescription}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" onClick={() => setSelected(app)}>
                    <Eye className="h-4 w-4" /> View
                  </Button>
                  {app.status === "pending" && (
                    <>
                      <Button size="sm" onClick={() => review(app._id, "approved")}>Approve</Button>
                      <Button size="sm" variant="destructive" onClick={() => { setRejectTarget(app); setRejectionReason(""); }}>
                        Reject
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* View Details Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#25251F]">{selected.storeName}</h2>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>
            <p className="text-xs text-[#55554F]">Applicant: {selected.userName} ({selected.userEmail})</p>
            {selected.specialty && <p className="text-sm"><strong>Specialty:</strong> {selected.specialty}</p>}
            {selected.portfolioUrl && <p className="text-sm"><strong>Portfolio:</strong> <a href={selected.portfolioUrl} target="_blank" rel="noreferrer" className="text-[#515A38] underline">{selected.portfolioUrl}</a></p>}
            <p className="text-sm text-slate-700"><strong>Description:</strong> {selected.storeDescription}</p>
            {selected.rejectionReason && <p className="text-sm text-rose-600"><strong>Rejection Reason:</strong> {selected.rejectionReason}</p>}
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {rejectTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-[#25251F]">Reject Application</h2>
            <p className="mt-1 text-xs text-[#55554F]">Provide a reason for rejecting &ldquo;{rejectTarget.storeName}&rdquo;.</p>
            <form onSubmit={handleRejectSubmit} className="mt-4 space-y-3">
              <textarea
                rows={3}
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Enter rejection reason..."
                className="w-full rounded-lg border border-[#D8D0C2] p-3 text-sm"
                required
              />
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setRejectTarget(null)}>Cancel</Button>
                <Button type="submit" variant="destructive">Confirm Reject</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
