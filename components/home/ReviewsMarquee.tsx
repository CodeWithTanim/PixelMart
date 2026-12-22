"use client";

import { Star } from "lucide-react";
import { Review } from "@/types";

function ReviewCard({ rev }: { rev: Review }) {
  return (
    <article className="flex w-80 shrink-0 flex-col justify-between rounded-2xl border border-[#D8D0C2] bg-white p-5">
      <div>
        <div className="mb-2.5 flex items-center gap-1 text-amber-500" aria-label={`Rated ${rev.rating} out of 5`}>
          {Array.from({ length: rev.rating }).map((_, idx) => (
            <Star key={idx} className="h-4 w-4 fill-amber-500" aria-hidden="true" />
          ))}
        </div>
        <p className="text-sm leading-relaxed text-[#25251F]">&ldquo;{rev.comment}&rdquo;</p>
      </div>
      <div className="mt-4 border-t border-[#D8D0C2] pt-3">
        <p className="text-sm font-bold text-[#25251F]">{rev.buyerName}</p>
        {rev.productName && (
          <p className="truncate text-xs font-medium text-[#515A38]">{rev.productName}</p>
        )}
      </div>
    </article>
  );
}

export function ReviewsMarquee({ reviews }: { reviews: Review[] }) {
  if (!reviews.length) return null;

  const chunkSize = Math.max(1, Math.ceil(reviews.length / 3));
  const row1 = reviews.slice(0, chunkSize);
  const row2 = reviews.slice(chunkSize, chunkSize * 2);
  const row3 = reviews.slice(chunkSize * 2);

  const rows = [
    { items: row1.length ? row1 : reviews, dir: "animate-marquee-ltr" },
    { items: row2.length ? row2 : reviews, dir: "animate-marquee-rtl" },
    { items: row3.length ? row3 : reviews, dir: "animate-marquee-ltr" },
  ];

  return (
    <div className="w-full space-y-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      {rows.map((row, rIdx) => (
        <div key={rIdx} className="marquee-row flex overflow-hidden">
          <div className={`flex w-max shrink-0 gap-5 ${row.dir}`}>
            {[...row.items, ...row.items, ...row.items, ...row.items].map((rev, idx) => (
              <ReviewCard key={`${rIdx}-${rev._id}-${idx}`} rev={rev} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
