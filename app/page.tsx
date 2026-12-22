"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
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
import { HeroSlider } from "@/components/home/HeroSlider";
import { ReviewsMarquee } from "@/components/home/ReviewsMarquee";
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
    <MotionConfig reducedMotion="user">
      <div className="overflow-x-hidden bg-[#F4F0E8] text-[#25251F]">
        {/* 2. Full-Viewport Hero Slider + Search Overlay */}
        <section aria-labelledby="hero-heading">
          <HeroSlider
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSearch={handleHeroSearch}
          />
        </section>

        {/* 3. AI Recommender */}
        <AiRecommender />

        {/* 4. Browse Categories */}
        <section aria-labelledby="categories-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="categories-heading" className="text-2xl font-extrabold tracking-tight text-[#25251F] sm:text-3xl">
                Browse Categories
              </h2>
              <p className="mt-1 text-base text-[#55554F]">Jump straight into the digital asset type you need.</p>
            </div>
            <Link href="/explore" className="text-base font-semibold text-[#515A38] underline-offset-4 hover:underline">
              View All Categories →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              "Website Templates",
              "UI Kits",
              "Source Code",
              "Graphics & Illustrations",
              "E-Books & Guides",
              "Presentation Templates",
            ].map((cat) => (
              <Link
                key={cat}
                href={`/explore?category=${encodeURIComponent(cat)}`}
                className="flex min-h-[64px] items-center justify-center rounded-2xl border border-[#D8D0C2] bg-white p-4 text-center text-base font-semibold text-[#25251F] transition-colors hover:border-[#515A38] hover:text-[#515A38]"
              >
                {cat}
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Featured Products */}
        <section aria-labelledby="featured-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="featured-heading" className="text-2xl font-extrabold tracking-tight text-[#25251F] sm:text-3xl">
                Featured Digital Products
              </h2>
              <p className="mt-1 text-base text-[#55554F]">Hand-picked, admin-approved assets ready for instant download.</p>
            </div>
            <Link href="/explore" className="text-base font-semibold text-[#515A38] underline-offset-4 hover:underline">
              View All Products →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>

        {/* 5. Trending Products */}
        <section aria-labelledby="trending-heading" className="border-y border-[#D8D0C2] bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 id="trending-heading" className="text-2xl font-extrabold tracking-tight text-[#25251F] sm:text-3xl">
                  Trending Now
                </h2>
                <p className="mt-1 text-base text-[#55554F]">Most popular downloads based on verified sales.</p>
              </div>
              <Link href="/explore?sort=best_selling" className="text-base font-semibold text-[#515A38] underline-offset-4 hover:underline">
                Explore Trending →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {trending.slice(0, 3).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* 7. Featured Creators */}
        {creators.length > 0 && (
          <section aria-labelledby="creators-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <h2 id="creators-heading" className="text-2xl font-extrabold tracking-tight text-[#25251F] sm:text-3xl">
                Featured Creators
              </h2>
              <p className="mt-2 text-base text-[#55554F]">Independent designers and engineers powering PixelMart.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {creators.map((c) => (
                <Link
                  key={c._id}
                  href={`/creators/${c._id}`}
                  className="flex items-center gap-4 rounded-2xl border border-[#D8D0C2] bg-white p-5 transition-colors hover:border-[#515A38]"
                >
                  <img
                    src={c.image || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop"}
                    alt={`${c.name} profile`}
                    className="h-16 w-16 rounded-full border border-[#D8D0C2] object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-[#25251F]">{c.storeName || c.name}</h3>
                    <p className="text-sm text-[#55554F]">{c.name}</p>
                    <p className="mt-1 text-sm font-semibold text-[#515A38]">
                      {c.productCount} Published {c.productCount === 1 ? "Product" : "Products"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 8. Why Choose PixelMart */}
        <section aria-labelledby="why-heading" className="border-y border-[#D8D0C2] bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <h2 id="why-heading" className="text-2xl font-extrabold text-[#25251F] sm:text-3xl">
                Why Choose PixelMart?
              </h2>
              <p className="mt-2 text-base text-[#55554F]">Built for quality, security, and creator success.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: ShieldCheck, title: "Trusted Digital Creators", desc: "Every seller and product is reviewed by our admin team before going live." },
                { icon: Zap, title: "Convenient Digital Access", desc: "Access your purchased files immediately from your Buyer Dashboard." },
                { icon: Layers, title: "Creator-Friendly", desc: "Sellers keep 90% of every sale with transparent analytics." },
                { icon: CheckCircle2, title: "Quality Digital Products", desc: "Clear file types, file sizes, previews, and verified buyer reviews." },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-[#D8D0C2] bg-[#F4F0E8] p-6">
                  <item.icon className="mb-4 h-7 w-7 text-[#515A38]" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-[#25251F]">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#55554F]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Customer Reviews (3-Row Marquee) */}
        {reviews.length > 0 && (
          <section aria-labelledby="reviews-heading" className="py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8 text-center">
              <h2 id="reviews-heading" className="text-2xl font-extrabold tracking-tight text-[#25251F] sm:text-3xl">
                What Customers Say
              </h2>
              <p className="mt-2 text-base text-[#55554F]">Verified feedback from developers and designers.</p>
            </div>
            <ReviewsMarquee reviews={reviews} />
          </section>
        )}

        {/* 10. Become a Seller CTA */}
        <section aria-labelledby="cta-heading" className="mx-auto max-w-7xl px-4 pb-18 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#515A38] px-6 py-14 text-center text-white sm:px-12">
            <h2 id="cta-heading" className="text-2xl font-extrabold sm:text-3xl">
              Ready to Share Your Digital Creations?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#F4F0E8] sm:text-lg">
              Join PixelMart as a creator, upload your templates, UI kits, or source code, and earn
              90% on every sale.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/become-seller">
                <Button size="lg" variant="secondary">
                  Become a Seller
                </Button>
              </Link>
              <Link href="/explore">
                <Button size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white/10">
                  Explore Products
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
