import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Quote } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-[#F4F0E8] text-[#25251F]">
      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden bg-[#25251F] text-white">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=800&fit=crop"
          alt="Creators collaborating on digital products"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto max-w-5xl px-4 py-24 text-center sm:px-6 sm:py-32">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl leading-[1.1]">
            We&apos;re here to spark{" "}
            <span className="text-[#D8D0C2]">digital creativity</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F4F0E8] sm:text-lg">
            PixelMart is a curated multi-vendor marketplace that empowers independent creators to
            publish, sell, and scale premium digital assets worldwide.
          </p>
        </div>
      </section>

      {/* 2. PixelMart Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#25251F] sm:text-4xl">
            PixelMart&apos;s Values
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#55554F]">
            Our purpose is centered around empowering creative professionals and developers to thrive
            with transparent licensing, fair earnings, and quality-reviewed assets.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-[#D8D0C2] bg-white">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=650&fit=crop"
              alt="Digital product analytics and design"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-extrabold text-[#515A38]">Customer first.</h3>
              <p className="mt-2 text-base leading-relaxed text-[#55554F]">
                Every decision and product review is focused on delivering real value for builders
                and designers. We earn trust by ensuring every asset is verified before going live.
              </p>
            </div>
            <div className="space-y-2 border-t border-[#D8D0C2] pt-5 text-xl font-extrabold text-[#25251F]">
              <p>Build our future.</p>
              <p>Make it happen.</p>
              <p>Empower independent creators.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Alternating Editorial Showcase */}
      <section className="bg-[#25251F] py-20 text-white">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {/* Block A */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div className="space-y-5">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                AI tools to accelerate your discovery
              </h2>
              <p className="text-base leading-relaxed text-[#D8D0C2]">
                Describe what you are building and let PixelMart&apos;s AI recommendation engine
                surface the exact templates, UI kits, and source code packages you need.
              </p>
              <Link href="/#ai-recommender-heading" className="inline-block">
                <Button>
                  Try AI Discovery <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="overflow-hidden rounded-3xl border border-[#55554F]">
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&h=600&fit=crop"
                alt="3D abstract digital art"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          {/* Block B */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div className="order-2 overflow-hidden rounded-3xl border border-[#55554F] lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&h=600&fit=crop"
                alt="UI design systems and templates"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="order-1 space-y-5 lg:order-2">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Curated creative resources
              </h2>
              <p className="text-base leading-relaxed text-[#D8D0C2]">
                Browse website templates, Figma UI kits, full-stack source code, 3D illustrations,
                e-books, and investor pitch decks — all reviewed for quality and clarity.
              </p>
              <Link href="/explore" className="inline-block">
                <Button variant="secondary">
                  Explore Marketplace <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Community Quotes */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            {
              quote:
                "I would definitely recommend PixelMart to any product team — it has the clean templates and UI kits we need to ship faster.",
              author: "Tariq Hasan",
              role: "Frontend Lead",
            },
            {
              quote:
                "Selling our Next.js starters on PixelMart is effortless. Keeping 90% of every sale makes a huge difference for indie creators.",
              author: "Amina Rahman",
              role: "Creator, PixelCraft Studio",
            },
          ].map((item) => (
            <div key={item.author} className="rounded-2xl border border-[#D8D0C2] bg-white p-8">
              <Quote className="mb-4 h-7 w-7 text-[#515A38]" aria-hidden="true" />
              <p className="text-lg font-medium leading-relaxed text-[#25251F]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-5 border-t border-[#D8D0C2] pt-4">
                <p className="font-bold text-[#25251F]">{item.author}</p>
                <p className="text-sm text-[#55554F]">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Come Create With Us CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#515A38] px-6 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Come create with us</h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#F4F0E8]">
            Turn your templates, UI systems, and code packages into recurring income on PixelMart.
          </p>
          <div className="mt-7 flex justify-center gap-4">
            <Link href="/become-seller">
              <Button size="lg" variant="secondary">
                Become a Seller
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
