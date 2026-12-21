"use client";

import { useState } from "react";
import { Sparkles, Loader2, Send } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Product } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function AiRecommender() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState("");
  const [results, setResults] = useState<Product[]>([]);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      toast.error("Please describe what digital asset you are looking for.");
      return;
    }
    setLoading(true);
    try {
      const res = await apiFetch<{
        success: boolean;
        summary: string;
        recommendations: Product[];
      }>("/api/ai/recommend", {
        method: "POST",
        body: JSON.stringify({ query }),
      });
      setSummary(res.summary);
      setResults(res.recommendations || []);
    } catch (err: any) {
      toast.error(err.message || "Could not fetch AI recommendations.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 via-white to-violet-50/80 p-6 sm:p-10 shadow-sm">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Discovery
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Ask PixelMart AI to Find Your Asset
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Describe your project (e.g., &ldquo;Next.js SaaS dashboard template&rdquo; or &ldquo;3D icons for fintech&rdquo;)
          </p>

          <form onSubmit={handleRecommend} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What are you building today?"
              className="h-12 flex-1 bg-white"
            />
            <Button type="submit" size="lg" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Thinking...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Recommend
                </>
              )}
            </Button>
          </form>
        </div>

        {summary && (
          <div className="mt-8">
            <p className="mb-6 rounded-xl bg-white/90 p-4 text-center text-sm font-medium text-slate-700 border border-indigo-100">
              {summary}
            </p>
            {results.length > 0 && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {results.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
