import Link from "next/link";
import { FileText } from "lucide-react";

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing or using PixelMart, you agree to be bound by these Terms & Conditions and all applicable marketplace guidelines.",
  },
  {
    title: "2. Digital Product Licensing",
    body: "Purchasing a digital asset grants you a non-exclusive license to use the product in personal or client projects. You may not redistribute, resell, or share the raw source files as a standalone product.",
  },
  {
    title: "3. Seller Terms & Commission",
    body: "Approved Sellers retain 90% of every verified sale, while PixelMart retains a 10% platform commission. All submitted products undergo administrative quality review before publication.",
  },
  {
    title: "4. Account Conduct & Moderation",
    body: "Users must not attempt to bypass authentication, manipulate reviews, or upload unauthorized content. Administrators reserve the right to reject products, moderate reviews, or block accounts that violate platform rules.",
  },
  {
    title: "5. Payments & Refunds",
    body: "Payments are processed securely via Stripe or Cash on Delivery (COD). Because digital products are delivered immediately upon purchase, refunds are evaluated case-by-case for defective or misrepresented files.",
  },
];

export default function TermsPage() {
  return (
    <div className="bg-[#F4F0E8] text-[#25251F] py-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8D0C2] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#515A38]">
            <FileText className="h-4 w-4" /> Legal
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#25251F] sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-base text-[#55554F]">
            Clear guidelines for buyers, creators, and administrators on PixelMart.
          </p>
        </div>

        <div className="space-y-5">
          {SECTIONS.map((sec) => (
            <section
              key={sec.title}
              className="rounded-2xl border border-[#D8D0C2] bg-white p-6 sm:p-8"
            >
              <h2 className="text-lg font-extrabold text-[#25251F]">{sec.title}</h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#55554F]">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-[#D8D0C2] bg-white p-6 text-center">
          <p className="text-sm text-[#55554F]">
            Need clarification on licensing or seller terms?{" "}
            <Link href="/contact" className="font-semibold text-[#515A38] underline-offset-4 hover:underline">
              Contact our support team →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
