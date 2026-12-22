"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ShoppingCart, LogOut, LayoutDashboard, GitCompare, Sun, Moon } from "lucide-react";
import { PixelMartLogo } from "@/components/layout/Logo";
import { useSession, signOut } from "@/lib/auth-client";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { cart, compareList } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("pixelmart_theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = !dark;
    const applyTheme = () => {
      setDark(next);
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("pixelmart_theme", next ? "dark" : "light");
    };

    const doc = document as any;
    if (!doc.startViewTransition) {
      applyTheme();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(applyTheme);
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  const user = session?.user as any;
  const role = user?.role || "buyer";
  const dashboardHref =
    role === "admin"
      ? "/dashboard/admin"
      : role === "seller"
      ? "/dashboard/seller"
      : "/dashboard/buyer";

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out successfully.");
    router.push("/");
    router.refresh();
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Explore Products" },
    { href: "/become-seller", label: "Become a Seller" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#D8D0C2] bg-[#F4F0E8]/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#515A38]"
        >
          <PixelMartLogo />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-1.5 py-2 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#515A38] ${
                  active ? "text-[#515A38] font-semibold" : "text-[#55554F] hover:text-[#25251F]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {(!user || role === "buyer") && compareList.length > 0 && (
            <Link
              href="/compare"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D8D0C2] bg-white px-3 text-sm font-medium text-[#25251F] hover:bg-[#EAE3D5]"
            >
              <GitCompare className="h-4 w-4 text-[#515A38]" aria-hidden="true" />
              <span>Compare ({compareList.length})</span>
            </Link>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D8D0C2] bg-white text-[#25251F] hover:bg-[#EAE3D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#515A38]"
          >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {(!user || role === "buyer") && (
            <Link
              href="/checkout"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D8D0C2] bg-white text-[#25251F] hover:bg-[#EAE3D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#515A38]"
              aria-label={`Shopping Cart with ${cart.length} items`}
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              {cart.length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#515A38] text-[11px] font-bold text-white">
                  {cart.length}
                </span>
              )}
            </Link>
          )}

          {!isPending && user ? (
            <>
              <Link href={dashboardHref}>
                <Button variant="outline" size="sm">
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  Dashboard
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Register</Button>
              </Link>
            </>
          )}
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D8D0C2] bg-white text-[#25251F] md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Navigation Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#D8D0C2] bg-[#F4F0E8] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#25251F] hover:bg-[#EAE3D5]"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#D8D0C2]">
              <Button variant="outline" size="sm" onClick={toggleTheme}>
                {dark ? "Light" : "Dark"}
              </Button>
              <Link href="/checkout" onClick={() => setMobileOpen(false)} className="flex-1">
                <Button variant="outline" className="w-full" size="sm">
                  Cart ({cart.length})
                </Button>
              </Link>
              {user ? (
                <>
                  <Link href={dashboardHref} onClick={() => setMobileOpen(false)} className="flex-1">
                    <Button className="w-full" size="sm">
                      Dashboard
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm" onClick={handleLogout}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileOpen(false)} className="flex-1">
                    <Button variant="outline" className="w-full" size="sm">
                      Login
                    </Button>
                  </Link>
                  <Link href="/register" onClick={() => setMobileOpen(false)} className="flex-1">
                    <Button className="w-full" size="sm">
                      Register
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
