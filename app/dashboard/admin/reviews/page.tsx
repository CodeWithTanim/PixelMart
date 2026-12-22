"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Review } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Star, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [removeTarget, setRemoveTarget] = useState<Review | null>(null);
  const [reason, setReason] = useState("");

  const load = () => {
    setLoading(true);
    apiFetch<{ data: Review[] }>("/api/reviews/admin/all")
      .then((res) => setReviews(res.data || []))
      .catch((err) => toast.error(err.message || "Failed to load reviews."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleConfirmRemove = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!removeTarget || !reason.trim()) {
      toast.error("Moderation reason is required.");
      return;
    }
    try {
      await apiFetch(`/api/reviews/${removeTarget._id}`, {
        method: "DELETE",
        body: JSON.stringify({ reason: reason.trim() }),
      });
      toast.success("Review removed.");
      setRemoveTarget(null);
      setReason("");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardShell title="Review Moderation" allowedRoles={["admin"]} navItems={adminNavItems}>
      {loading ? (
        <div className="flex items-center justify-center p-10">
          <Loader2 className="h-6 w-6 animate-spin text-[#515A38]" />
        </div>
      ) : reviews.length === 0 ? (
        <Card><CardContent className="p-6 text-center text-sm text-[#55554F]">No reviews found.</CardContent></Card>
      ) : (
        <div className="space-y-4">
          {reviews.map((r) => (
            <Card key={r._id}>
              <CardContent className="flex items-start justify-between gap-4 p-5">
                <div>
                  <p className="font-bold text-[#25251F]">{r.productName || r.productId}</p>
                  <p className="text-xs text-[#55554F]">
                    Reviewer: {r.buyerName} • {new Date(r.createdAt).toLocaleDateString()}
                  </p>
                  <div className="my-1.5 flex items-center gap-1 text-amber-400">
                    {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />)}
                  </div>
                  <p className="text-sm text-slate-600">{r.comment}</p>
                </div>
                <Button variant="ghost" size="icon" title="Remove Review" onClick={() => { setRemoveTarget(r); setReason(""); }}>
                  <Trash2 className="h-4 w-4 text-rose-500" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {removeTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-[#25251F]">Remove Review</h2>
            <p className="mt-1 text-xs text-[#55554F]">
              Provide a moderation reason for removing {removeTarget.buyerName}&apos;s review.
            </p>
            <form onSubmit={handleConfirmRemove} className="mt-4 space-y-3">
              <textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter moderation reason..."
                className="w-full rounded-lg border border-[#D8D0C2] p-3 text-sm"
                required
              />
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setRemoveTarget(null)}>Cancel</Button>
                <Button type="submit" variant="destructive">Remove Review</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
