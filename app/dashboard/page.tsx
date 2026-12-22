"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { Loader2 } from "lucide-react";

export default function DashboardRedirectPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending) return;
    const user = session?.user as any;
    if (!user) {
      router.replace("/login");
      return;
    }
    const role = user.role || "buyer";
    if (role === "admin") router.replace("/dashboard/admin");
    else if (role === "seller") router.replace("/dashboard/seller");
    else router.replace("/dashboard/buyer");
  }, [isPending, session, router]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-[#515A38]" />
    </div>
  );
}
