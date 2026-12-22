"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, ArrowRight, GitCompare, ShoppingCart, Eye, X } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useStore } from "@/context/StoreContext";
import { useSession } from "@/lib/auth-client";

export function ProductCard({ product }: { product: Product }) {
  const { toggleCompare, compareList, addToCart } = useStore();
  const { data: session } = useSession();
  const [quickView, setQuickView] = useState(false);
  const role = (session?.user as any)?.role;
  const isBuyerOrGuest = !role || role === "buyer";
  const isCompared = compareList.some((p) => p._id === product._id);
  const hasDiscount = product.discountPrice != null && product.discountPrice < product.price;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#D8D0C2] bg-white transition-shadow hover:shadow-md">
      <Link
        href={`/products/${product._id}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#F4F0E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#515A38]"
      >
        <img
          src={product.thumbnail}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full border border-[#D8D0C2] bg-white px-3 py-1 text-xs font-semibold text-[#25251F]">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center justify-between text-sm text-[#55554F]">
          <span className="truncate font-medium">by {product.sellerName}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#25251F]">
            <Star className="h-4 w-4 fill-amber-500 text-amber-500" aria-hidden="true" />
            {product.averageRating > 0 ? product.averageRating.toFixed(1) : "New"}
          </span>
        </div>

        <Link
          href={`/products/${product._id}`}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#515A38] rounded"
        >
          <h3 className="mb-2 line-clamp-2 text-lg font-bold leading-snug text-[#25251F] hover:text-[#515A38] transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="mb-5 line-clamp-2 text-base leading-relaxed text-[#55554F]">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-[#D8D0C2]/70 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-[#25251F]">
              {formatPrice(hasDiscount ? product.discountPrice! : product.price)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-[#55554F] line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isBuyerOrGuest && (
              <>
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  aria-label={`Add ${product.name} to cart`}
                  title="Add to Cart"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D8D0C2] text-[#55554F] hover:border-[#515A38] hover:bg-[#F4F0E8] hover:text-[#515A38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#515A38]"
                >
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(product)}
                  aria-label={`Compare ${product.name}`}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#515A38] ${
                    isCompared
                      ? "border-[#515A38] bg-[#F4F0E8] text-[#515A38]"
                      : "border-[#D8D0C2] text-[#55554F] hover:bg-[#F4F0E8]"
                  }`}
                >
                  <GitCompare className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setQuickView(true)}
              aria-label={`Quick view ${product.name}`}
              title="Quick View"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D8D0C2] text-[#55554F] hover:border-[#515A38] hover:bg-[#F4F0E8] hover:text-[#515A38] transition-colors"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link href={`/products/${product._id}`}>
              <Button size="sm">
                View Details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {quickView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#D8D0C2] bg-white shadow-xl">
            <div className="relative aspect-[16/9] w-full bg-[#F4F0E8]">
              <img src={product.thumbnail} alt={product.name} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => setQuickView(false)}
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#25251F] shadow"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <span className="text-xs font-semibold uppercase text-[#515A38]">{product.category}</span>
              <h3 className="text-xl font-extrabold text-[#25251F]">{product.name}</h3>
              <p className="text-sm text-[#55554F]">{product.shortDescription}</p>
              <p className="text-xs text-[#55554F]">
                {product.fileType} • {product.fileSize} • by {product.sellerName}
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-[#D8D0C2]">
                <span className="text-xl font-extrabold text-[#25251F]">
                  {formatPrice(hasDiscount ? product.discountPrice! : product.price)}
                </span>
                <div className="flex gap-2">
                  {isBuyerOrGuest && (
                    <Button size="sm" variant="outline" onClick={() => addToCart(product)}>
                      <ShoppingCart className="h-4 w-4" /> Add to Cart
                    </Button>
                  )}
                  <Link href={`/products/${product._id}`} onClick={() => setQuickView(false)}>
                    <Button size="sm">Full Details</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
