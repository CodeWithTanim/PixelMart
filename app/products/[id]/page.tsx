"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Star, ShoppingCart, Zap, Heart, FileType, HardDrive, Tag, Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Product, Review } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useSession } from "@/lib/auth-client";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session } = useSession();
  const { addToCart } = useStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadData = async () => {
    try {
      const [prodRes, revRes] = await Promise.all([
        apiFetch<{ data: Product }>(`/api/products/${id}`),
        apiFetch<{ data: Review[] }>(`/api/reviews/product/${id}`),
      ]);
      setProduct(prodRes.data);
      setReviews(revRes.data || []);
      if (prodRes.data) {
        try {
          const prev = JSON.parse(localStorage.getItem("pixelmart_recent") || "[]");
          const filtered = prev.filter((p: Product) => p._id !== prodRes.data._id);
          localStorage.setItem("pixelmart_recent", JSON.stringify([prodRes.data, ...filtered].slice(0, 3)));
        } catch {}
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to load product.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) loadData();
  }, [id]);

  const handleBuyNow = () => {
    if (!session?.user) {
      toast.info("Please log in to purchase this product.");
      router.push(`/login?callbackUrl=/products/${id}`);
      return;
    }
    if (product) {
      addToCart(product);
      router.push("/checkout");
    }
  };

  const handleAddToCart = () => {
    if (!session?.user) {
      toast.info("Please log in to add products to your cart.");
      router.push(`/login?callbackUrl=/products/${id}`);
      return;
    }
    if (product) addToCart(product);
  };

  const handleWishlist = async () => {
    if (!session?.user) {
      toast.info("Please log in to save products to your wishlist.");
      router.push(`/login?callbackUrl=/products/${id}`);
      return;
    }
    try {
      const res = await apiFetch<{ message: string }>(`/api/users/wishlist/${id}`, { method: "POST" });
      toast.success(res.message);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error("Please write a review comment.");
      return;
    }
    setSubmittingReview(true);
    try {
      await apiFetch("/api/reviews", {
        method: "POST",
        body: JSON.stringify({ productId: id, rating, comment }),
      });
      toast.success("Review submitted!");
      setComment("");
      loadData();
    } catch (err: any) {
      toast.error(err.message || "Could not submit review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#515A38]" />
      </div>
    );
  }

  if (!product) {
    return <div className="p-16 text-center text-[#55554F]">Product not found.</div>;
  }

  const hasDiscount = product.discountPrice != null && product.discountPrice < product.price;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Left: Images & Description */}
        <div className="space-y-8 lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-[#D8D0C2] bg-white">
            <img src={product.thumbnail} alt={product.name} className="aspect-[16/10] w-full object-cover" />
          </div>

          {Array.isArray(product.previewImages) && product.previewImages.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {product.previewImages.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${product.name} preview ${idx + 1}`}
                  className="aspect-[16/10] w-full rounded-xl border border-[#D8D0C2] object-cover"
                />
              ))}
            </div>
          )}

          <div className="rounded-2xl border border-[#D8D0C2] bg-white p-6 sm:p-8">
            <Badge className="mb-3">{product.category}</Badge>
            <h1 className="text-2xl font-extrabold text-[#25251F] sm:text-3xl">{product.name}</h1>
            <p className="mt-2 text-sm text-[#55554F]">
              Created by{" "}
              <Link href={`/creators/${product.sellerId}`} className="font-semibold text-[#515A38] hover:underline">
                {product.sellerName}
              </Link>
              {(product as any).updatedAt && (
                <span className="ml-3 text-xs text-slate-400">
                  • Last updated {new Date((product as any).updatedAt).toLocaleDateString()}
                </span>
              )}
            </p>

            <div className="mt-6 space-y-4">
              <h2 className="text-lg font-bold text-[#25251F]">Overview</h2>
              <p className="text-sm leading-relaxed text-slate-600">{product.shortDescription}</p>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
                {product.fullDescription}
              </p>
            </div>

            {product.tags?.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
                <Tag className="h-4 w-4 text-slate-400" />
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Reviews Section */}
          <div className="rounded-2xl border border-[#D8D0C2] bg-white p-6 sm:p-8">
            <h2 className="mb-6 text-xl font-bold text-[#25251F]">
              Customer Reviews ({reviews.length})
            </h2>

            {session?.user && (
              <form onSubmit={handleReviewSubmit} className="mb-8 space-y-3 rounded-xl bg-[#F4F0E8] p-4">
                <div className="flex items-center gap-3">
                  <label className="text-sm font-medium text-slate-700">Your Rating:</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="rounded-lg border border-[#D8D0C2] bg-white px-2.5 py-1 text-sm"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>{r} Stars</option>
                    ))}
                  </select>
                </div>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={3}
                  placeholder="Share your experience with this digital product (verified buyers only)..."
                  className="w-full rounded-lg border border-[#D8D0C2] bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#515A38]"
                />
                <Button type="submit" size="sm" disabled={submittingReview}>
                  {submittingReview ? "Submitting..." : "Submit Review"}
                </Button>
              </form>
            )}

            {reviews.length === 0 ? (
              <p className="text-sm text-[#55554F]">No reviews yet for this product.</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div key={rev._id} className="border-b border-slate-100 pb-4 last:border-none">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#25251F]">{rev.buyerName}</span>
                      <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Purchase Card */}
        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[#25251F]">
                  {formatPrice(hasDiscount ? product.discountPrice! : product.price)}
                </span>
                {hasDiscount && (
                  <span className="text-base text-slate-400 line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>

              {(!session?.user || (session.user as any).role === "buyer") ? (
                <div className="space-y-3">
                  <Button className="w-full" size="lg" onClick={handleBuyNow}>
                    <Zap className="h-4 w-4" />
                    Buy Now
                  </Button>
                  <Button variant="outline" className="w-full" size="lg" onClick={handleAddToCart}>
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                  <Button variant="ghost" className="w-full" size="sm" onClick={handleWishlist}>
                    <Heart className="h-4 w-4 text-rose-500" />
                    Save to Wishlist
                  </Button>
                </div>
              ) : (
                <p className="rounded-xl border border-[#D8D0C2] bg-[#F4F0E8] p-3 text-center text-xs text-[#55554F]">
                  Viewing as {(session.user as any).role}. Purchasing is available for Buyer accounts.
                </p>
              )}

              <div className="space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-600">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><FileType className="h-4 w-4 text-slate-400" /> File Type</span>
                  <span className="font-semibold text-[#25251F]">{product.fileType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><HardDrive className="h-4 w-4 text-slate-400" /> File Size</span>
                  <span className="font-semibold text-[#25251F]">{product.fileSize}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><Star className="h-4 w-4 text-amber-400" /> Rating</span>
                  <span className="font-semibold text-[#25251F]">
                    {product.averageRating > 0 ? `${product.averageRating} (${product.reviewCount})` : "No ratings yet"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
