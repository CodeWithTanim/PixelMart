import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center">
      <span className="mb-2 text-6xl font-extrabold text-[#515A38]">404</span>
      <h1 className="mb-2 text-2xl font-bold text-[#25251F]">Page Not Found</h1>
      <p className="mb-6 max-w-md text-sm text-[#55554F]">
        The digital asset or page you are looking for does not exist or has been moved.
      </p>
      <Link href="/">
        <Button>Back to Home</Button>
      </Link>
    </div>
  );
}
