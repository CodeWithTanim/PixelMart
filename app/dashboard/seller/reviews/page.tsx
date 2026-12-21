"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { sellerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Review } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function SellerReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    apiFetch<{ data: Review[] }>("/api/reviews/seller/my").then((res) => setReviews(res.data || [])).catch(() => {});
  }, []);

  return (
    <DashboardShell title="Product Reviews" allowedRoles={["seller", "admin"]} navItems={sellerNavItems}>
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <Card><CardContent className="p-6 text-sm text-slate-500">No customer reviews yet.</CardContent></Card>
        ) : (
          reviews.map((r) => (
            <Card key={r._id}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{r.productName}</span>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />)}
                  </div>
                </div>
                <p className="mt-1 text-xs text-slate-500">by {r.buyerName}</p>
                <p className="mt-2 text-sm text-slate-600">{r.comment}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </DashboardShell>
  );
}
