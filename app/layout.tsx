import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { StoreProvider } from "@/context/StoreContext";
import { AppShell } from "@/components/layout/AppShell";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  icons: {
    icon: "/Logo.png",
    apple: "/Logo.png",
  },
  title: {
    default: "PixelMart – Digital Product Marketplace",
    template: "%s | PixelMart",
  },
  description:
    "Discover, purchase, and securely download website templates, UI kits, source code packages, and creative digital assets from independent creators.",
  keywords: [
    "digital marketplace",
    "website templates",
    "Next.js templates",
    "UI kits",
    "Figma design systems",
    "source code",
    "digital assets",
  ],
  openGraph: {
    title: "PixelMart – Digital Product Marketplace",
    description:
      "Curated multi-vendor marketplace for website templates, UI kits, source code, and creative digital assets.",
    type: "website",
    siteName: "PixelMart",
  },
  twitter: {
    card: "summary_large_image",
    title: "PixelMart – Digital Product Marketplace",
    description:
      "Discover, purchase, and securely download website templates, UI kits, and source code.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-[#F4F0E8] text-[#25251F] text-base leading-relaxed antialiased flex flex-col`}>
        <StoreProvider>
          <AppShell>{children}</AppShell>
          <Toaster richColors position="top-right" />
        </StoreProvider>
      </body>
    </html>
  );
}
