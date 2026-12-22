"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Loader2, Store, BadgeCheck } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Product } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";

export default function PublicCreatorProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [creator, setCreator] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    apiFetch<{ data: { creator: any; products: Product[] } }>(`/api/users/creators/${id}`)
      .then((res) => {
        setCreator(res.data?.creator || null);
        setProducts(res.data?.products || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#515A38]" />
      </div>
    );
  }

  if (!creator) {
    return <div className="p-16 text-center text-[#55554F]">Creator profile not found.</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col items-start gap-6 rounded-2xl border border-[#D8D0C2] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
        <img
          src={creator.image || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&h=160&fit=crop"}
          alt={creator.name}
          className="h-20 w-20 rounded-full border border-[#D8D0C2] object-cover"
        />
        <div>
          <div className="flex items-center gap-2">
            <Store className="h-5 w-5 text-[#515A38]" />
            <h1 className="text-2xl font-extrabold text-[#25251F]">{creator.storeName || creator.name}</h1>
            {creator.isVerifiedSeller && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
                <BadgeCheck className="h-3.5 w-3.5" /> Verified
              </span>
            )}
          </div>
          <p className="text-sm text-[#55554F]">by {creator.name}</p>
          {(creator.storeDescription || creator.bio) && (
            <p className="mt-2 max-w-2xl text-sm text-slate-600">{creator.storeDescription || creator.bio}</p>
          )}
        </div>
      </div>

      <h2 className="mb-6 text-xl font-extrabold text-[#25251F]">
        Approved Products ({products.length})
      </h2>

      {products.length === 0 ? (
        <p className="text-sm text-[#55554F]">No approved products published yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
