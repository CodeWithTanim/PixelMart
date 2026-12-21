"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ArrowRight, GitCompare } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { toggleCompare, compareList } = useStore();
  const isCompared = compareList.some((p) => p._id === product._id);
  const hasDiscount = product.discountPrice != null && product.discountPrice < product.price;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <Link href={`/products/${product._id}`} className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={product.thumbnail}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <Badge variant="default" className="bg-white/90 text-slate-900 backdrop-blur-sm">
            {product.category}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
          <span className="truncate font-medium">by {product.sellerName}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.averageRating > 0 ? product.averageRating.toFixed(1) : "New"}
          </span>
        </div>

        <Link href={`/products/${product._id}`}>
          <h3 className="mb-2 line-clamp-2 text-base font-bold text-slate-900 hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-slate-900">
              {formatPrice(hasDiscount ? product.discountPrice! : product.price)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-slate-400 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => toggleCompare(product)}
              title="Compare product"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                isCompared
                  ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                  : "border-slate-200 text-slate-500 hover:bg-slate-50"
              }`}
            >
              <GitCompare className="h-3.5 w-3.5" />
            </button>
            <Link href={`/products/${product._id}`}>
              <Button size="sm">
                View Details
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
