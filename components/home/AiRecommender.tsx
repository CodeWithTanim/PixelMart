"use client";

import { useState } from "react";
import { Compass, Loader2, Send } from "lucide-react";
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
    <section aria-labelledby="ai-recommender-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-[#D8D0C2] bg-white p-6 sm:p-12">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D8D0C2] bg-[#F4F0E8] px-4 py-1.5 text-sm font-semibold text-[#515A38]">
            <Compass className="h-4 w-4" aria-hidden="true" />
            AI-Powered Discovery
          </div>
          <h2 id="ai-recommender-heading" className="text-2xl font-extrabold tracking-tight text-[#25251F] sm:text-3xl">
            Ask PixelMart AI to Find Your Asset
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#55554F]">
            Describe what you are building (for example, &ldquo;Next.js SaaS dashboard template&rdquo; or &ldquo;3D icons for fintech&rdquo;) and get tailored recommendations.
          </p>

          <form onSubmit={handleRecommend} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="ai-query-input" className="sr-only">
              Describe the digital product you need
            </label>
            <Input
              id="ai-query-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What are you building today?"
              className="h-12 flex-1 border-[#D8D0C2] bg-[#F4F0E8] text-base text-[#25251F] placeholder:text-[#55554F]"
            />
            <Button type="submit" size="lg" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Thinking...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Get Recommendations
                </>
              )}
            </Button>
          </form>
        </div>

        {summary && (
          <div className="mt-10" aria-live="polite">
            <p className="mb-8 rounded-2xl border border-[#D8D0C2] bg-[#F4F0E8] p-4 text-center text-base font-medium text-[#25251F]">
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
