"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { buyerNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Order } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, FileType, HardDrive } from "lucide-react";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function BuyerDownloadsPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    apiFetch<{ data: Order[] }>("/api/orders/my")
      .then((res) => setOrders((res.data || []).filter((o) => o.paymentStatus === "paid")))
      .catch(() => {});
  }, []);

  const handleDownload = async (productId: string, productName: string, fileType?: string) => {
    try {
      const res = await fetch(`${API_URL}/api/orders/download/${productId}`, { credentials: "include" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Download failed.");
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const ext = (fileType || "txt").toLowerCase();
      a.download = `${productName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      toast.success(`Downloading "${productName}"`);
    } catch (err: any) {
      toast.error(err.message || "Could not download file.");
    }
  };

  const downloadableItems = orders.flatMap((o) =>
    o.items.map((item) => ({ ...item, orderId: o.orderId, purchasedAt: o.createdAt }))
  );

  return (
    <DashboardShell title="My Downloads" allowedRoles={["buyer"]} navItems={buyerNavItems}>
      {downloadableItems.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-sm text-[#55554F]">
            You have no downloadable products yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {downloadableItems.map((item, idx) => (
            <Card key={`${item.orderId}-${item.productId}-${idx}`}>
              <CardContent className="flex items-center justify-between gap-4 p-5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-bold text-[#25251F]">{item.productName}</p>
                    <Badge variant="default">Ready</Badge>
                  </div>
                  <p className="mt-1 flex items-center gap-3 text-xs text-[#55554F]">
                    <span className="inline-flex items-center gap-1"><FileType className="h-3.5 w-3.5" /> {item.fileType}</span>
                    <span className="inline-flex items-center gap-1"><HardDrive className="h-3.5 w-3.5" /> {item.fileSize}</span>
                  </p>
                  <p className="mt-1 text-xs text-[#55554F]">Order: {item.orderId}</p>
                </div>
                <Button size="sm" onClick={() => handleDownload(item.productId, item.productName, item.fileType)}>
                  <Download className="h-4 w-4" /> Download
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
