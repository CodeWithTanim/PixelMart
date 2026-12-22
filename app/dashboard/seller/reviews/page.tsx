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
  const [productFilter, setProductFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all");

  useEffect(() => {
    apiFetch<{ data: Review[] }>("/api/reviews/seller/my").then((res) => setReviews(res.data || [])).catch(() => {});
  }, []);

  const productNames = Array.from(new Set(reviews.map((r) => r.productName || r.productId)));
  const filtered = reviews.filter((r) => {
    const matchProduct = productFilter === "all" || (r.productName || r.productId) === productFilter;
    const matchRating = ratingFilter === "all" || r.rating === Number(ratingFilter);
    return matchProduct && matchRating;
  });

  return (
    <DashboardShell title="Product Reviews" allowedRoles={["seller"]} navItems={sellerNavItems}>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <select
          value={productFilter}
          onChange={(e) => setProductFilter(e.target.value)}
          className="h-10 rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
        >
          <option value="all">All Products</option>
          {productNames.map((name) => <option key={name} value={name}>{name}</option>)}
        </select>
        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
          className="h-10 rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
        >
          <option value="all">All Ratings</option>
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
        </select>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <Card><CardContent className="p-6 text-sm text-[#55554F]">No matching customer reviews.</CardContent></Card>
        ) : (
          filtered.map((r) => (
            <Card key={r._id}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#25251F]">{r.productName}</span>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />)}
                  </div>
                </div>
                <p className="mt-1 text-xs text-[#55554F]">by {r.buyerName}</p>
                <p className="mt-2 text-sm text-slate-600">{r.comment}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </DashboardShell>
  );
}
