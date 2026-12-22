import Link from "next/link";
import { ShieldCheck } from "lucide-react";

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "When you create an account on PixelMart, we collect your name, email address, and optional profile photo. When you purchase or sell digital products, we also record order details, transaction IDs, and payout/commission records.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use your information to authenticate your session, process orders via Stripe or COD, deliver digital downloads, display verified customer reviews, and maintain platform security.",
  },
  {
    title: "3. Authentication & Data Security",
    body: "User authentication is managed securely through Better Auth with encrypted session cookies and hashed credentials. Private digital product storage keys are never exposed to unauthorized users.",
  },
  {
    title: "4. Third-Party Services",
    body: "We integrate with Google OAuth for optional sign-in, Stripe for test/live card payments, and Google Gemini for AI-powered product discovery. These services only receive the minimum data required to function.",
  },
  {
    title: "5. Your Rights & Account Control",
    body: "You can update your profile information anytime from your Buyer or Seller dashboard, or contact our support team to request account deletion.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F4F0E8] text-[#25251F] py-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8D0C2] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#515A38]">
            <ShieldCheck className="h-4 w-4" /> Legal
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#25251F] sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-base text-[#55554F]">
            How PixelMart collects, uses, and protects your personal information.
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
            Have questions about our Privacy Policy?{" "}
            <Link href="/contact" className="font-semibold text-[#515A38] underline-offset-4 hover:underline">
              Contact our support team →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
