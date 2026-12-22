"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Loader2, Upload } from "lucide-react";
import { toast } from "sonner";

export function ImageUploadInput({
  value,
  onChange,
  placeholder = "https://i.ibb.co/...",
  required = false,
}: {
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.message || "Upload failed.");
      onChange(data.url);
      toast.success("Image uploaded to ImgBB!");
    } catch (err: any) {
      toast.error(err.message || "ImgBB upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <Input
        type="url"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="flex-1"
      />
      <label className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D8D0C2] bg-white px-4 text-sm font-semibold text-[#25251F] hover:bg-[#F4F0E8] shrink-0">
        {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
        <span>{uploading ? "Uploading..." : "Upload"}</span>
        <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
      </label>
    </div>
  );
}
