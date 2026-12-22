"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/api";

const SLIDES = [
  {
    category: "Website Templates",
    title: "Next.js & Tailwind SaaS Starters",
    subtitle: "Production-ready landing pages and dashboards",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&h=900&fit=crop",
  },
  {
    category: "UI Kits",
    title: "Figma & React Design Systems",
    subtitle: "Accessible components and auto-layout tokens",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1600&h=900&fit=crop",
  },
  {
    category: "Source Code",
    title: "Full-Stack APIs & Boilerplates",
    subtitle: "Modular Express, MongoDB, and TypeScript backends",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1600&h=900&fit=crop",
  },
  {
    category: "Graphics & Illustrations",
    title: "3D Tech & Vector Illustrations",
    subtitle: "High-resolution SVG and PNG asset packs",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&h=900&fit=crop",
  },
  {
    category: "E-Books & Guides",
    title: "Engineering & Design Playbooks",
    subtitle: "Practical handbooks written by industry practitioners",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&h=900&fit=crop",
  },
  {
    category: "Presentation Templates",
    title: "Startup Investor Pitch Decks",
    subtitle: "Minimalist slides built for Seed & Series A",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&h=900&fit=crop",
  },
  {
    category: "UI Kits",
    title: "Mobile App UI & Wireframes",
    subtitle: "iOS and Android screens ready for rapid prototyping",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&h=900&fit=crop",
  },
  {
    category: "Website Templates",
    title: "Agency & Creative Portfolios",
    subtitle: "Editorial layouts built for studios and freelancers",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1600&h=900&fit=crop",
  },
  {
    category: "Source Code",
    title: "AI & SaaS Backend Kits",
    subtitle: "Clean REST APIs with authentication and billing",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&h=900&fit=crop",
  },
  {
    category: "Graphics & Illustrations",
    title: "Brand Identity & Icon Systems",
    subtitle: "Scalable vector icons for web and mobile apps",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop",
  },
  {
    category: "E-Books & Guides",
    title: "Product Design & UX Handbooks",
    subtitle: "Step-by-step guides to accessible interfaces",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&h=900&fit=crop",
  },
  {
    category: "Presentation Templates",
    title: "Product Launch & Keynote Decks",
    subtitle: "Clean slide decks for demos and stakeholders",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1600&h=900&fit=crop",
  },
  {
    category: "Website Templates",
    title: "E-Commerce Storefront Themes",
    subtitle: "Fast, conversion-focused online shop templates",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&h=900&fit=crop",
  },
  {
    category: "UI Kits",
    title: "Fintech & Analytics Dashboards",
    subtitle: "Data tables, charts, and dark-mode UI kits",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&h=900&fit=crop",
  },
  {
    category: "Source Code",
    title: "Developer Tools & CLI Starters",
    subtitle: "TypeScript-first packages ready to ship",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1600&h=900&fit=crop",
  },
  {
    category: "Graphics & Illustrations",
    title: "Editorial & Abstract Visuals",
    subtitle: "Curated artwork for modern digital brands",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=1600&h=900&fit=crop",
  },
];

export function HeroSlider({
  searchQuery,
  setSearchQuery,
  onSearch,
}: {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  onSearch: (e: React.FormEvent) => void;
}) {
  const [slides, setSlides] = useState(SLIDES);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    apiFetch<{ data: typeof SLIDES }>("/api/slides")
      .then((res) => {
        if (res.data && res.data.length > 0) setSlides(res.data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const delay = 5000 + Math.floor(Math.random() * 2000); // 5-7 seconds
    const timer = setTimeout(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [index, slides.length]);

  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);

  const current = slides[index] || slides[0];

  return (
    <div className="relative h-[calc(100vh-72px)] min-h-[480px] w-full overflow-hidden bg-[#25251F]">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={current.image}
            alt={current.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#25251F]/55" />
        </motion.div>
      </AnimatePresence>

      {/* Search Overlay */}
      <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-4 text-center text-white">
        <span className="mb-3 inline-block rounded-full bg-[#515A38] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white">
          {current.category}
        </span>
        <h1 id="hero-heading" className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          {current.title}
        </h1>
        <p className="mt-3 max-w-xl text-base text-[#F4F0E8] sm:text-lg">
          {current.subtitle}
        </p>

        <form onSubmit={onSearch} className="mt-7 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
          <label htmlFor="hero-search-input" className="sr-only">
            Search digital products
          </label>
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3.5 h-5 w-5 text-[#55554F]" aria-hidden="true" />
            <Input
              id="hero-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates, UI kits, React, Figma..."
              className="h-12 border-[#D8D0C2] bg-white pl-11 text-base text-[#25251F] placeholder:text-[#55554F]"
            />
          </div>
          <Button type="submit" size="lg">
            Search
          </Button>
        </form>

        <Link
          href={`/explore?category=${encodeURIComponent(current.category)}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#F4F0E8] underline-offset-4 hover:underline"
        >
          Explore {current.category} <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Left / Right Controls */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D8D0C2] bg-white/90 text-[#25251F] hover:bg-white transition-colors"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D8D0C2] bg-white/90 text-[#25251F] hover:bg-white transition-colors"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-5 left-0 right-0 z-20 flex items-center justify-center gap-2">
        {slides.map((s, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`Go to slide ${idx + 1}: ${s.title}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === index ? "w-7 bg-white" : "w-2.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
