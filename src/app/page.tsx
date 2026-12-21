"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
  FileCode2,
  Palette,
  Layout,
  BookOpen,
  Star,
  CheckCircle2,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Product, Review } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";
import { AiRecommender } from "@/components/home/AiRecommender";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Creator {
  _id: string;
  name: string;
  image?: string;
  storeName?: string;
  productCount: number;
}

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [featured, setFeatured] = useState<Product[]>([]);
  const [trending, setTrending] = useState<Product[]>([]);
  const [creators, setCreators] = useState<Creator[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    apiFetch<{ data: Product[] }>("/api/products/featured").then((r) => setFeatured(r.data || [])).catch(() => {});
    apiFetch<{ data: Product[] }>("/api/products/trending").then((r) => setTrending(r.data || [])).catch(() => {});
    apiFetch<{ data: Creator[] }>("/api/users/creators").then((r) => setCreators(r.data || [])).catch(() => {});
    apiFetch<{ data: Review[] }>("/api/reviews/featured").then((r) => setReviews(r.data || [])).catch(() => {});
  }, []);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/explore?search=${encodeURIComponent(q)}` : "/explore");
  };

  return (
    <div className="overflow-hidden">
      {/* 1. Hero / Banner Section */}
      <section className="relative bg-gradient-to-b from-indigo-50/70 via-white to-slate-50 pt-14 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs">
                <Sparkles className="h-3.5 w-3.5" />
                Curated Digital Product Marketplace
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Build Faster with Premium{" "}
                <span className="text-indigo-600">Digital Assets</span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Discover production-ready website templates, UI kits, source code packages, and
                creative resources crafted by independent creators.
              </p>

              <form onSubmit={handleHeroSearch} className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search templates, UI kits, React, Figma..."
                    className="h-12 pl-11 bg-white shadow-xs"
                  />
                </div>
                <Button type="submit" size="lg">
                  Search
                </Button>
              </form>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link href="/explore">
                  <Button variant="outline" size="lg">
                    Explore All Products
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/become-seller" className="text-sm font-semibold text-indigo-600 hover:underline">
                  Start Selling Your Work →
                </Link>
              </div>
            </motion.div>

            {/* Visual Preview of Digital Asset Types */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { title: "Website Templates", desc: "Next.js, React & Tailwind", icon: Layout, color: "bg-indigo-600" },
                { title: "UI Kits & Systems", desc: "Figma & Design Tokens", icon: Palette, color: "bg-violet-600" },
                { title: "Source Code", desc: "APIs & SaaS Starters", icon: FileCode2, color: "bg-emerald-600" },
                { title: "E-Books & Guides", desc: "Playbooks & Decks", icon: BookOpen, color: "bg-amber-600" },
              ].map((item) => (
                <Link
                  key={item.title}
                  href={`/explore?category=${encodeURIComponent(item.title)}`}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className={`mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl text-white ${item.color}`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 group-hover:text-indigo-600">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. AI Recommendation Section */}
      <AiRecommender />

      {/* 3. Featured Products Section (6 approved products) */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Featured Digital Products
            </h2>
            <p className="mt-1 text-sm text-slate-500">Hand-picked, admin-approved assets ready for instant download.</p>
          </div>
          <Link href="/explore" className="text-sm font-semibold text-indigo-600 hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </motion.section>

      {/* 4. Trending Products Section */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="bg-white py-14 border-y border-slate-200/70"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Trending Now
              </h2>
              <p className="mt-1 text-sm text-slate-500">Most popular downloads based on verified sales.</p>
            </div>
            <Link href="/explore?sort=best_selling" className="text-sm font-semibold text-indigo-600 hover:underline">
              Explore trending →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trending.slice(0, 3).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5. Featured Creators Section */}
      {creators.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Featured Creators
            </h2>
            <p className="mt-1 text-sm text-slate-500">Independent designers and engineers powering PixelMart.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {creators.map((c) => (
              <div
                key={c._id}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <img
                  src={c.image || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop"}
                  alt={c.name}
                  className="h-14 w-14 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h3 className="font-bold text-slate-900">{c.storeName || c.name}</h3>
                  <p className="text-xs text-slate-500">{c.name}</p>
                  <p className="mt-1 text-xs font-semibold text-indigo-600">
                    {c.productCount} Published {c.productCount === 1 ? "Product" : "Products"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Why Choose PixelMart */}
      <section className="bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Why Choose PixelMart?</h2>
            <p className="mt-2 text-sm text-slate-400">Built for quality, speed, and creator success.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Verified Quality", desc: "Every digital asset is reviewed by our admin team before going live." },
              { icon: Zap, title: "Instant Downloads", desc: "Access your purchased files immediately from your Buyer Dashboard." },
              { icon: Sparkles, title: "Creator-Friendly", desc: "Sellers keep 90% of every sale with transparent analytics." },
              { icon: CheckCircle2, title: "Transparent Info", desc: "Clear file types, file sizes, previews, and verified buyer reviews." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-800/50 p-6">
                <item.icon className="mb-3 h-7 w-7 text-indigo-400" />
                <h3 className="font-bold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Customer Reviews Section */}
      {reviews.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              What Customers Say
            </h2>
            <p className="mt-1 text-sm text-slate-500">Verified feedback from developers and designers.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.slice(0, 4).map((rev) => (
              <div key={rev._id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div>
                  <div className="mb-2 flex items-center gap-1 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">&ldquo;{rev.comment}&rdquo;</p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <p className="text-sm font-bold text-slate-900">{rev.buyerName}</p>
                  {rev.productName && (
                    <p className="truncate text-xs text-indigo-600">{rev.productName}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. Extra Section: Become a Seller CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-indigo-600 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Ready to Share Your Digital Creations?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-indigo-100 sm:text-base">
            Join PixelMart as a creator, upload your templates, UI kits, or source code, and earn
            90% on every sale.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/become-seller">
              <Button size="lg" variant="secondary">
                Become a Seller
              </Button>
            </Link>
            <Link href="/explore">
              <Button size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10">
                Browse Marketplace
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
