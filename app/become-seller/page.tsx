"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Store, CheckCircle2, Clock, XCircle, Loader2 } from "lucide-react";

export default function BecomeSellerPage() {
  const { data: session, isPending } = useSession();
  const [application, setApplication] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [storeName, setStoreName] = useState("");
  const [storeDescription, setStoreDescription] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [specialty, setSpecialty] = useState("Website Templates");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    if (!session?.user) {
      setLoading(false);
      return;
    }
    apiFetch<{ data: any }>("/api/seller-applications/me")
      .then((res) => setApplication(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [session?.user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName.trim() || !storeDescription.trim()) {
      toast.error("Store Name and Store Description are required.");
      return;
    }
    if (!agreed) {
      toast.error("Please agree to the 10% platform commission and creator guidelines.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiFetch<{ data: any; message: string }>("/api/seller-applications", {
        method: "POST",
        body: JSON.stringify({ storeName, storeDescription, portfolioUrl, specialty, phone }),
      });
      toast.success(res.message);
      setApplication(res.data);
    } catch (err: any) {
      toast.error(err.message || "Failed to submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  if (isPending || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#515A38]" />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <Store className="mx-auto mb-4 h-12 w-12 text-[#515A38]" />
        <h1 className="text-2xl font-extrabold text-[#25251F]">Become a PixelMart Creator</h1>
        <p className="mt-2 text-sm text-[#55554F]">
          Please log in to your Buyer account to submit a Seller application.
        </p>
        <Link href="/login?callbackUrl=/become-seller">
          <Button className="mt-6">Login to Apply</Button>
        </Link>
      </div>
    );
  }

  const role = (session.user as any).role;
  if (role === "seller" || role === "admin") {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-emerald-600" />
        <h1 className="text-2xl font-extrabold text-[#25251F]">You are already a Seller!</h1>
        <p className="mt-2 text-sm text-[#55554F]">
          Head over to your Seller Dashboard to upload digital products and track sales.
        </p>
        <Link href="/dashboard/seller">
          <Button className="mt-6">Go to Seller Dashboard</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
        {/* Left: Creator Benefits */}
        <div className="space-y-6 lg:col-span-2">
          <span className="inline-block rounded-full border border-[#D8D0C2] bg-white px-3.5 py-1 text-xs font-semibold text-[#515A38]">
            Creator Program
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#25251F] sm:text-4xl">
            Turn your digital assets into recurring income
          </h1>
          <p className="text-base leading-relaxed text-[#55554F]">
            Publish website templates, UI kits, source code, and design resources on PixelMart.
          </p>
          <div className="space-y-3 rounded-2xl border border-[#D8D0C2] bg-white p-5">
            {[
              "Keep 90% net earnings on every verified sale",
              "Real-time sales and earnings analytics",
              "Admin quality review builds buyer trust",
              "Instant digital delivery to customers",
            ].map((benefit) => (
              <div key={benefit} className="flex items-start gap-2.5 text-sm text-[#25251F]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#515A38]" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Application Form */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-2xl font-extrabold">Seller Application</CardTitle>
            <p className="text-sm text-[#55554F]">
              Tell us about your store and the digital products you plan to publish.
            </p>
          </CardHeader>
          <CardContent>
          {application && application.status === "pending" ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center">
              <Clock className="mx-auto mb-3 h-10 w-10 text-amber-600" />
              <Badge variant="warning" className="mb-2">Pending Review</Badge>
              <h3 className="text-lg font-bold text-[#25251F]">{application.storeName}</h3>
              <p className="mt-1 text-sm text-slate-600">
                Your application is currently under review by an administrator.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {application?.status === "rejected" && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
                  <div className="flex items-center gap-2 font-bold">
                    <XCircle className="h-4 w-4" /> Previous Application Rejected
                  </div>
                  <p className="mt-1">Reason: {application.rejectionReason || "Not specified"}</p>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Store Name *</label>
                <Input
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="e.g., PixelCraft Studio"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Primary Specialty *</label>
                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#D8D0C2] bg-white px-3 text-base text-[#25251F]"
                >
                  <option value="Website Templates">Website Templates</option>
                  <option value="UI Kits">UI Kits</option>
                  <option value="Source Code">Source Code</option>
                  <option value="Graphics & Illustrations">Graphics & Illustrations</option>
                  <option value="E-Books & Guides">E-Books & Guides</option>
                  <option value="Presentation Templates">Presentation Templates</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Portfolio / GitHub / Dribbble URL</label>
                <Input
                  type="url"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="https://github.com/username"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Contact Phone / WhatsApp (Optional)</label>
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1XXX-XXXXXX"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Store Description *</label>
                <textarea
                  value={storeDescription}
                  onChange={(e) => setStoreDescription(e.target.value)}
                  rows={4}
                  placeholder="Tell us about the digital products you plan to sell..."
                  className="w-full rounded-xl border border-[#D8D0C2] p-3 text-base focus:outline-none focus:ring-2 focus:ring-[#515A38]"
                  required
                />
              </div>
              <label className="flex items-start gap-2.5 text-sm text-[#55554F] cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#515A38]"
                  required
                />
                <span>
                  I agree to PixelMart&apos;s 10% platform commission (90% seller earnings) and creator quality guidelines.
                </span>
              </label>

              <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Seller Application"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
      </div>
    </div>
  );
}
