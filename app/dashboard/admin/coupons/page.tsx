"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, PlusCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState("15");
  const [usageLimit, setUsageLimit] = useState("");
  const [creating, setCreating] = useState(false);

  const load = () => {
    setLoading(true);
    apiFetch<{ data: any[] }>("/api/coupons")
      .then((res) => setCoupons(res.data || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await apiFetch("/api/coupons", {
        method: "POST",
        body: JSON.stringify({ code, discountPercent: Number(discountPercent), usageLimit: usageLimit || null }),
      });
      toast.success("Coupon created!");
      setCode("");
      setUsageLimit("");
      load();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiFetch(`/api/coupons/${id}`, { method: "DELETE" });
      toast.success("Coupon deleted.");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardShell title="Coupon Management" allowedRoles={["admin"]} navItems={adminNavItems}>
      <Card className="mb-6">
        <CardContent className="p-6">
          <h2 className="mb-3 text-lg font-bold text-[#25251F]">Create Coupon</h2>
          <form onSubmit={handleCreate} className="flex flex-col gap-3 sm:flex-row">
            <Input placeholder="Code (e.g. SAVE25) *" value={code} onChange={(e) => setCode(e.target.value)} required />
            <Input type="number" min={1} max={90} placeholder="Discount %" value={discountPercent} onChange={(e) => setDiscountPercent(e.target.value)} required />
            <Input type="number" placeholder="Usage Limit (optional)" value={usageLimit} onChange={(e) => setUsageLimit(e.target.value)} />
            <Button type="submit" disabled={creating} className="shrink-0">
              <PlusCircle className="h-4 w-4" /> {creating ? "Adding..." : "Create"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0 overflow-x-auto">
          {loading ? (
            <div className="flex justify-center p-10"><Loader2 className="h-6 w-6 animate-spin text-[#515A38]" /></div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#D8D0C2] bg-[#F4F0E8] text-xs uppercase text-[#55554F]">
                <tr>
                  <th className="p-4">Code</th>
                  <th className="p-4">Discount</th>
                  <th className="p-4">Created By</th>
                  <th className="p-4">Usage</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8D0C2]/50">
                {coupons.length === 0 ? (
                  <tr><td colSpan={5} className="p-6 text-center text-[#55554F]">No custom coupons yet.</td></tr>
                ) : (
                  coupons.map((c) => (
                    <tr key={c._id}>
                      <td className="p-4 font-mono font-bold text-[#515A38]">{c.code}</td>
                      <td className="p-4 font-semibold">{c.discountPercent}%</td>
                      <td className="p-4 text-[#55554F]">{c.createdBy || "Admin"}</td>
                      <td className="p-4 text-[#55554F]">{c.usedCount || 0}{c.usageLimit ? ` / ${c.usageLimit}` : ""}</td>
                      <td className="p-4">
                        <Button size="icon" variant="ghost" onClick={() => handleDelete(c._id)}>
                          <Trash2 className="h-4 w-4 text-rose-500" />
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
    </DashboardShell>
  );
}
