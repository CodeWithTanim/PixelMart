"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { buyerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Order, Review } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Trash2, Pencil, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function BuyerReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [purchasedProducts, setPurchasedProducts] = useState<{ productId: string; productName: string }[]>([]);
  const [newProductId, setNewProductId] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Review | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([
      apiFetch<{ data: Review[] }>("/api/reviews/my"),
      apiFetch<{ data: Order[] }>("/api/orders/my"),
    ])
      .then(([revRes, ordRes]) => {
        const revs = revRes.data || [];
        setReviews(revs);
        const reviewedIds = new Set(revs.map((r) => r.productId));
        const items: { productId: string; productName: string }[] = [];
        const seen = new Set<string>();
        for (const o of ordRes.data || []) {
          if (o.paymentStatus !== "paid") continue;
          for (const it of o.items) {
            if (!reviewedIds.has(it.productId) && !seen.has(it.productId)) {
              seen.add(it.productId);
              items.push({ productId: it.productId, productName: it.productName });
            }
          }
        }
        setPurchasedProducts(items);
        if (items.length > 0) setNewProductId(items[0].productId);
      })
      .catch((err) => toast.error(err.message || "Failed to load reviews."))
      .finally(() => setLoading(false));
  };

  const handleCreateReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductId || !newComment.trim()) {
      toast.error("Please select a product and write a comment.");
      return;
    }
    setSubmitting(true);
    try {
      await apiFetch("/api/reviews", {
        method: "POST",
        body: JSON.stringify({ productId: newProductId, rating: newRating, comment: newComment.trim() }),
      });
      toast.success("Review submitted!");
      setNewComment("");
      load();
    } catch (err: any) {
      toast.error(err.message || "Failed to submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openEdit = (r: Review) => {
    setEditing(r);
    setRating(r.rating);
    setComment(r.comment);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !comment.trim()) {
      toast.error("Review comment is required.");
      return;
    }
    setSaving(true);
    try {
      await apiFetch(`/api/reviews/${editing._id}`, {
        method: "PATCH",
        body: JSON.stringify({ rating, comment: comment.trim() }),
      });
      toast.success("Review updated.");
      setEditing(null);
      load();
    } catch (err: any) {
      toast.error(err.message || "Failed to update review.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiFetch(`/api/reviews/${id}`, { method: "DELETE" });
      toast.success("Review deleted.");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardShell title="My Reviews" allowedRoles={["buyer"]} navItems={buyerNavItems}>
      {purchasedProducts.length > 0 && (
        <Card className="mb-6">
          <CardContent className="p-6">
            <h2 className="mb-3 text-lg font-bold text-[#25251F]">Write a Review</h2>
            <form onSubmit={handleCreateReview} className="space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <select
                  value={newProductId}
                  onChange={(e) => setNewProductId(e.target.value)}
                  className="h-11 rounded-xl border border-[#D8D0C2] bg-white px-3 text-sm text-[#25251F]"
                >
                  {purchasedProducts.map((p) => (
                    <option key={p.productId} value={p.productId}>{p.productName}</option>
                  ))}
                </select>
                <select
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                  className="h-11 rounded-xl border border-[#D8D0C2] bg-white px-3 text-sm text-[#25251F]"
                >
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
                </select>
              </div>
              <textarea
                rows={3}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your experience with this purchased product..."
                className="w-full rounded-xl border border-[#D8D0C2] bg-white p-3 text-sm text-[#25251F]"
                required
              />
              <Button type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Review"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
      {loading ? (
        <div className="flex items-center justify-center p-10">
          <Loader2 className="h-6 w-6 animate-spin text-[#515A38]" />
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <Card><CardContent className="p-6 text-sm text-[#55554F]">You have not submitted any reviews yet.</CardContent></Card>
          ) : (
            reviews.map((r) => (
              <Card key={r._id}>
                <CardContent className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <p className="font-bold text-[#25251F]">{r.productName || r.productId}</p>
                    <div className="my-1 flex items-center gap-1 text-amber-400">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-slate-600">{r.comment}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" title="Edit Review" onClick={() => openEdit(r)}>
                      <Pencil className="h-4 w-4 text-[#515A38]" />
                    </Button>
                    <Button variant="ghost" size="icon" title="Delete Review" onClick={() => handleDelete(r._id)}>
                      <Trash2 className="h-4 w-4 text-rose-500" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-[#25251F]">Edit Review</h2>
            <p className="mt-1 text-xs text-[#55554F]">{editing.productName || editing.productId}</p>
            <form onSubmit={handleUpdate} className="mt-4 space-y-3">
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-slate-700">Rating:</label>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="rounded-lg border border-[#D8D0C2] bg-white px-2.5 py-1 text-sm"
                >
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
                </select>
              </div>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full rounded-lg border border-[#D8D0C2] p-3 text-sm"
                required
              />
              <div className="flex justify-end gap-2">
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
