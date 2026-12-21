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
  const [specialty, setSpecialty] = useState("");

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
    setSubmitting(true);
    try {
      const res = await apiFetch<{ data: any; message: string }>("/api/seller-applications", {
        method: "POST",
        body: JSON.stringify({ storeName, storeDescription, portfolioUrl, specialty }),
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
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <Store className="mx-auto mb-4 h-12 w-12 text-indigo-600" />
        <h1 className="text-2xl font-extrabold text-slate-900">Become a PixelMart Creator</h1>
        <p className="mt-2 text-sm text-slate-500">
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
        <h1 className="text-2xl font-extrabold text-slate-900">You are already a Seller!</h1>
        <p className="mt-2 text-sm text-slate-500">
          Head over to your Seller Dashboard to upload digital products and track sales.
        </p>
        <Link href="/dashboard/seller">
          <Button className="mt-6">Go to Seller Dashboard</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-extrabold">Become a Seller on PixelMart</CardTitle>
          <p className="text-sm text-slate-500">
            Apply to publish your digital templates, UI kits, and source code. Keep 90% of every sale.
          </p>
        </CardHeader>
        <CardContent>
          {application && application.status === "pending" ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center">
              <Clock className="mx-auto mb-3 h-10 w-10 text-amber-600" />
              <Badge variant="warning" className="mb-2">Pending Review</Badge>
              <h3 className="text-lg font-bold text-slate-900">{application.storeName}</h3>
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
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Specialty</label>
                <Input
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  placeholder="e.g., Next.js Templates, Figma UI Kits"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Portfolio / GitHub URL</label>
                <Input
                  type="url"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="https://github.com/username"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Store Description *</label>
                <textarea
                  value={storeDescription}
                  onChange={(e) => setStoreDescription(e.target.value)}
                  rows={4}
                  placeholder="Tell us about the digital products you plan to sell..."
                  className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Seller Application"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
