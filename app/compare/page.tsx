"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Trash2, GitCompare } from "lucide-react";

export default function ComparePage() {
  const { compareList, toggleCompare, clearCompare } = useStore();

  if (compareList.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <GitCompare className="mx-auto mb-4 h-12 w-12 text-slate-400" />
        <h1 className="text-2xl font-extrabold text-[#25251F]">Product Comparison</h1>
        <p className="mt-2 text-sm text-[#55554F]">
          Add up to 3 products from the marketplace to compare their price, category, file type, and ratings.
        </p>
        <Link href="/explore">
          <Button className="mt-6">Explore Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-[#25251F]">Compare Products ({compareList.length}/3)</h1>
        <Button variant="outline" size="sm" onClick={clearCompare}>
          Clear All
        </Button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#D8D0C2] bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#D8D0C2] bg-[#F4F0E8]">
              <th className="p-4 font-semibold text-slate-600">Feature</th>
              {compareList.map((p) => (
                <th key={p._id} className="p-4 font-bold text-[#25251F]">
                  <div className="flex items-center justify-between gap-2">
                    <Link href={`/products/${p._id}`} className="hover:text-[#515A38]">
                      {p.name}
                    </Link>
                    <button onClick={() => toggleCompare(p)} className="text-slate-400 hover:text-rose-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="p-4 font-medium text-[#55554F]">Category</td>
              {compareList.map((p) => <td key={p._id} className="p-4">{p.category}</td>)}
            </tr>
            <tr>
              <td className="p-4 font-medium text-[#55554F]">Price</td>
              {compareList.map((p) => (
                <td key={p._id} className="p-4 font-bold text-[#515A38]">
                  {formatPrice(p.discountPrice ?? p.price)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-medium text-[#55554F]">File Type</td>
              {compareList.map((p) => <td key={p._id} className="p-4">{p.fileType}</td>)}
            </tr>
            <tr>
              <td className="p-4 font-medium text-[#55554F]">File Size</td>
              {compareList.map((p) => <td key={p._id} className="p-4">{p.fileSize}</td>)}
            </tr>
            <tr>
              <td className="p-4 font-medium text-[#55554F]">Rating</td>
              {compareList.map((p) => (
                <td key={p._id} className="p-4">{p.averageRating > 0 ? `${p.averageRating} / 5` : "New"}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
