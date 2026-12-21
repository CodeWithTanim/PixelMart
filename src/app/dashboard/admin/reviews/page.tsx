"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Review } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Star } from "lucide-react";
import { toast } from "sonner";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  const load = () => {
    apiFetch<{ data: Review[] }>("/api/reviews/admin/all").then((res) => setReviews(res.data || [])).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: string) => {
    const reason = window.prompt("Reason for removing this review:");
    if (!reason) return;
    try {
      await apiFetch(`/api/reviews/${id}`, { method: "DELETE" });
      toast.success("Review removed.");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardShell title="Review Moderation" allowedRoles={["admin"]} navItems={adminNavItems}>
      <div className="space-y-4">
        {reviews.map((r) => (
          <Card key={r._id}>
            <CardContent className="flex items-start justify-between p-5">
              <div>
                <p className="font-bold text-slate-900">{r.productName || r.productId}</p>
                <p className="text-xs text-slate-500">by {r.buyerName}</p>
                <div className="my-1 flex items-center gap-1 text-amber-400">
                  {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />)}
                </div>
                <p className="text-sm text-slate-600">{r.comment}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(r._id)}>
                <Trash2 className="h-4 w-4 text-rose-500" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}
