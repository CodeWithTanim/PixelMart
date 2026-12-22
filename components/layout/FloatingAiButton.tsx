"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Compass, X, Send, Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function FloatingAiButton() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState("");
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 4500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await apiFetch<{ summary: string; recommendations: Product[] }>("/api/ai/recommend", {
        method: "POST",
        body: JSON.stringify({ query }),
      });
      setSummary(res.summary);
      setResults(res.recommendations || []);
    } catch (err: any) {
      toast.error(err.message || "AI search failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open PixelMart Agent"
        title="PixelMart Agent"
        className="group animate-gentle-float fixed bottom-6 right-6 z-40 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#515A38] text-white shadow-lg hover:bg-[#3F472B] cursor-pointer"
      >
        <img src="/agent_logo.png" alt="PixelMart Agent" className="h-full w-full rounded-full object-cover" />
        <span className="pointer-events-none absolute right-20 whitespace-nowrap rounded-lg bg-[#25251F] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          PixelMart Agent
        </span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-end bg-black/40 p-4 sm:p-6">
          <div className="w-full max-w-md rounded-2xl border border-[#D8D0C2] bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-[#25251F]">
                <Compass className="h-5 w-5 text-[#515A38]" />
                <span>PixelMart AI Finder</span>
              </div>
              <button onClick={() => setOpen(false)} className="text-[#55554F] hover:text-[#25251F]">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSearch} className="flex gap-2">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask AI for templates, UI kits..."
                className="flex-1"
              />
              <Button type="submit" size="icon" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </form>

            {summary && (
              <div className="mt-4 max-h-72 space-y-2.5 overflow-y-auto">
                <p className="text-xs text-[#55554F]">{summary}</p>
                {results.map((p) => (
                  <Link
                    key={p._id}
                    href={`/products/${p._id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl border border-[#D8D0C2] p-2.5 hover:bg-[#F4F0E8]"
                  >
                    <img src={p.thumbnail} alt={p.name} className="h-12 w-16 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#25251F]">{p.name}</p>
                      <p className="text-xs font-semibold text-[#515A38]">{formatPrice(p.discountPrice ?? p.price)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
