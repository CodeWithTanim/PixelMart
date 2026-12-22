"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Category, Product } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function ExploreContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [fileType, setFileType] = useState(searchParams.get("fileType") || "all");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [minRating, setMinRating] = useState(searchParams.get("minRating") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "newest");
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState({ totalCount: 0, currentPage: 1, totalPages: 1, pageSize: 12 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: Category[] }>("/api/categories")
      .then((r) => setCategories(r.data || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (category !== "all") params.set("category", category);
    if (fileType !== "all") params.set("fileType", fileType);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (minRating) params.set("minRating", minRating);
    if (sort) params.set("sort", sort);
    params.set("page", String(page));
    params.set("limit", "15");

    setLoading(true);
    apiFetch<{ data: Product[]; pagination: typeof pagination }>(`/api/products?${params.toString()}`)
      .then((res) => {
        setProducts(res.data || []);
        if (res.pagination) setPagination(res.pagination);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [search, category, fileType, minPrice, maxPrice, minRating, sort, page]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (category !== "all") params.set("category", category);
    router.replace(`/explore?${params.toString()}`);
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setFileType("all");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");
    setSort("newest");
    setPage(1);
    router.replace("/explore");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#25251F]">Explore Products</h1>
          <p className="mt-1 text-sm text-[#55554F]">
            Showing {products.length} of {pagination.totalCount} approved digital assets
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex w-full max-w-md gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by name, description, or tags..."
              className="pl-9"
            />
          </div>
          <Button type="submit">Search</Button>
        </form>
      </div>

      {/* Filters & Sorting Bar */}
      <div className="mb-8 grid grid-cols-1 gap-3 rounded-2xl border border-[#D8D0C2] bg-white p-4 sm:grid-cols-2 lg:grid-cols-6">
        <select
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
          className="h-10 rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c.name}>{c.name}</option>
          ))}
        </select>

        <select
          value={fileType}
          onChange={(e) => { setFileType(e.target.value); setPage(1); }}
          className="h-10 rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
        >
          <option value="all">All File Types</option>
          <option value="ZIP">ZIP</option>
          <option value="FIG">FIG (Figma)</option>
          <option value="PDF">PDF</option>
          <option value="SVG">SVG</option>
          <option value="PPTX">PPTX</option>
        </select>

        <Input
          type="number"
          placeholder="Min Price ($)"
          value={minPrice}
          onChange={(e) => { setMinPrice(e.target.value); setPage(1); }}
        />

        <Input
          type="number"
          placeholder="Max Price ($)"
          value={maxPrice}
          onChange={(e) => { setMaxPrice(e.target.value); setPage(1); }}
        />

        <select
          value={minRating}
          onChange={(e) => { setMinRating(e.target.value); setPage(1); }}
          className="h-10 rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm"
        >
          <option value="">Any Rating</option>
          <option value="4">4+ Stars</option>
          <option value="4.5">4.5+ Stars</option>
        </select>

        <select
          value={sort}
          onChange={(e) => { setSort(e.target.value); setPage(1); }}
          className="h-10 rounded-lg border border-[#D8D0C2] bg-white px-3 text-sm font-medium"
        >
          <option value="newest">Recently Added</option>
          <option value="best_selling">Best Selling</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-2xl bg-slate-200/70" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <SlidersHorizontal className="mx-auto mb-3 h-10 w-10 text-slate-400" />
          <h3 className="text-lg font-bold text-[#25251F]">No matching products found</h3>
          <p className="mt-1 text-sm text-[#55554F]">Try adjusting your search keywords or clearing filters.</p>
          <Button variant="outline" className="mt-4" onClick={resetFilters}>
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <span className="text-sm font-medium text-slate-600">
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-[#55554F]">Loading marketplace...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
