import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
        <ShieldAlert className="h-7 w-7" />
      </div>
      <h1 className="mb-2 text-2xl font-bold text-[#25251F]">Unauthorized Access</h1>
      <p className="mb-6 max-w-md text-sm text-[#55554F]">
        You do not have permission to view this page. Please log in with an authorized account.
      </p>
      <div className="flex gap-3">
        <Link href="/">
          <Button variant="outline">Go Home</Button>
        </Link>
        <Link href="/login">
          <Button>Login</Button>
        </Link>
      </div>
    </div>
  );
}
