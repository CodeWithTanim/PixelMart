"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Mail, MapPin, Code2 } from "lucide-react";
import { PixelMartLogo } from "@/components/layout/Logo";
import { apiFetch } from "@/lib/api";

export function Footer() {
  const [settings, setSettings] = useState({
    description:
      "A curated multi-vendor marketplace for website templates, UI kits, source code, and creative digital assets.",
    email: "support@pixelmart.dev",
    location: "Dhaka, Bangladesh",
    xUrl: "https://x.com",
    githubUrl: "https://github.com",
    copyright: `© ${new Date().getFullYear()} PixelMart Digital Marketplace. All rights reserved.`,
  });

  useEffect(() => {
    apiFetch<{ data: any }>("/api/settings/footer")
      .then((res) => {
        if (res.data) {
          setSettings((prev) => ({
            description: res.data.description || prev.description,
            email: res.data.email || prev.email,
            location: res.data.location || prev.location,
            xUrl: res.data.xUrl || prev.xUrl,
            githubUrl: res.data.githubUrl || prev.githubUrl,
            copyright: res.data.copyright || prev.copyright,
          }));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="border-t border-[#D8D0C2] bg-[#25251F] text-[#EAE3D5]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center">
              <PixelMartLogo light />
            </Link>
            <p className="text-base leading-relaxed text-[#D8D0C2]">{settings.description}</p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Marketplace</h4>
            <ul className="space-y-3 text-base">
              <li><Link href="/explore" className="hover:text-white underline-offset-4 hover:underline">Explore Products</Link></li>
              <li><Link href="/become-seller" className="hover:text-white underline-offset-4 hover:underline">Become a Seller</Link></li>
              <li><Link href="/about" className="hover:text-white underline-offset-4 hover:underline">About PixelMart</Link></li>
              <li><Link href="/contact" className="hover:text-white underline-offset-4 hover:underline">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Legal</h4>
            <ul className="space-y-3 text-base">
              <li><Link href="/privacy-policy" className="hover:text-white underline-offset-4 hover:underline">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white underline-offset-4 hover:underline">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Connect</h4>
            <ul className="space-y-3 text-base text-[#D8D0C2]">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#D8D0C2]" aria-hidden="true" />
                {settings.email}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#D8D0C2]" aria-hidden="true" />
                {settings.location}
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={settings.xUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="X (formerly Twitter)"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#55554F] text-[#EAE3D5] hover:bg-[#515A38] hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={settings.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#55554F] text-[#EAE3D5] hover:bg-[#515A38] hover:text-white transition-colors"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#55554F] pt-6 text-center text-sm text-[#D8D0C2]">
          {settings.copyright}
        </div>
      </div>
    </footer>
  );
}
