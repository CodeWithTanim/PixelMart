"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "../page";
import { apiFetch } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    apiFetch<{ data: any[] }>("/api/contacts")
      .then((res) => setMessages(res.data || []))
      .catch((err) => toast.error(err.message || "Failed to load messages."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: "read" | "replied") => {
    try {
      await apiFetch(`/api/contacts/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      toast.success(`Marked as ${status}.`);
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiFetch(`/api/contacts/${id}`, { method: "DELETE" });
      toast.success("Message deleted.");
      load();
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <DashboardShell title="Contact Messages" allowedRoles={["admin"]} navItems={adminNavItems}>
      {loading ? (
        <div className="flex items-center justify-center p-10"><Loader2 className="h-6 w-6 animate-spin text-[#515A38]" /></div>
      ) : messages.length === 0 ? (
        <Card><CardContent className="p-6 text-center text-sm text-[#55554F]">No contact messages yet.</CardContent></Card>
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <Card key={m._id}>
              <CardContent className="flex items-start justify-between gap-4 p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold text-[#25251F]">{m.firstName} {m.lastName}</p>
                    <Badge>{m.topic}</Badge>
                    <Badge variant={m.status === "replied" ? "success" : m.status === "read" ? "secondary" : "warning"}>
                      {m.status || "unread"}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#55554F]">{m.email} • {new Date(m.createdAt).toLocaleString()}</p>
                  <p className="mt-2 text-sm text-[#25251F]">{m.message}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {m.status !== "read" && (
                    <Button size="sm" variant="outline" onClick={() => updateStatus(m._id, "read")}>
                      Mark Read
                    </Button>
                  )}
                  {m.status !== "replied" && (
                    <Button size="sm" onClick={() => updateStatus(m._id, "replied")}>
                      Mark Replied
                    </Button>
                  )}
                  <Button size="icon" variant="ghost" onClick={() => handleDelete(m._id)}>
                    <Trash2 className="h-4 w-4 text-rose-500" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
