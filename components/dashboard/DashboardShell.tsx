"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession, signOut } from "@/lib/auth-client";
import { Loader2, Menu, X, LogOut } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

export function DashboardShell({
  title,
  allowedRoles,
  navItems,
  children,
}: {
  title: string;
  allowedRoles: string[];
  navItems: NavItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = session?.user as any;

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
      return;
    }
    const role = user.role || "buyer";
    if (!allowedRoles.includes(role)) {
      router.replace("/unauthorized");
    }
  }, [isPending, user, allowedRoles, pathname, router]);

  if (isPending || !user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#515A38]" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F4F0E8]">
      {/* Fixed Left Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-[#D8D0C2] bg-white p-5 lg:flex lg:sticky lg:top-0 lg:h-screen">
        <div>
          <div className="mb-6 flex items-center gap-3 border-b border-[#D8D0C2] pb-4">
            <img
              src={user.image || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"}
              alt={user.name}
              className="h-10 w-10 rounded-full object-cover border border-[#D8D0C2]"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#25251F]">{user.name}</p>
              <p className="text-xs font-semibold uppercase text-[#515A38]">{user.role || "buyer"} portal</p>
            </div>
          </div>

          <nav aria-label="Dashboard navigation" className="space-y-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#515A38] text-white font-semibold"
                      : "text-[#55554F] hover:bg-[#F4F0E8] hover:text-[#25251F]"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[#D8D0C2] pt-4">
          <Link
            href="/"
            className="text-sm font-medium text-[#55554F] underline-offset-4 hover:text-[#25251F] hover:underline"
          >
            View Storefront →
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-900/40" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-10 w-64 bg-white p-4 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-bold text-[#25251F]">{title}</span>
              <button onClick={() => setSidebarOpen(false)} className="text-[#25251F]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                    pathname === item.href ? "bg-[#515A38] text-white font-semibold" : "text-[#55554F] hover:bg-[#F4F0E8]"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 border-t border-[#D8D0C2] pt-4 space-y-2">
              <Link
                href="/"
                onClick={() => setSidebarOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm font-semibold text-[#515A38] hover:bg-[#F4F0E8]"
              >
                View Storefront →
              </Link>
              <button
                onClick={async () => { await signOut(); router.push("/"); }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-[#25251F] hover:bg-[#F4F0E8]"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 p-6 lg:p-8">
        <div className="mb-6 flex items-center justify-between border-b border-[#D8D0C2] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#55554F]">
              PixelMart {user.role || "buyer"}
            </p>
            <h1 className="text-2xl font-extrabold text-[#25251F]">{title}</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-[#25251F] px-3 py-1 text-xs font-bold uppercase text-white sm:inline-block">
              {user.role || "buyer"}
            </span>
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-lg border border-[#D8D0C2] bg-white px-3 py-1.5 text-xs font-semibold text-[#25251F] hover:bg-[#EAE3D5] sm:inline-flex"
            >
              Storefront
            </Link>
            <button
              onClick={async () => { await signOut(); router.push("/"); }}
              className="hidden items-center gap-1.5 rounded-lg border border-[#D8D0C2] bg-white px-3 py-1.5 text-xs font-semibold text-[#25251F] hover:bg-[#EAE3D5] sm:inline-flex"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
            <button
              onClick={() => setSidebarOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8D0C2] bg-white px-3 py-2 text-sm font-medium lg:hidden"
            >
              <Menu className="h-4 w-4" /> Menu
            </button>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
