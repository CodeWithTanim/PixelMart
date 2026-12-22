import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { SignJWT } from "jose";
import { auth } from "@/lib/auth";

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json({ token: null }, { status: 401 });
    }

    const secret = new TextEncoder().encode(process.env.BETTER_AUTH_SECRET || "");
    const token = await new SignJWT({
      id: session.user.id,
      email: session.user.email,
      role: (session.user as { role?: string }).role || "buyer",
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("15m")
      .sign(secret);

    return NextResponse.json({ token });
  } catch {
    return NextResponse.json({ token: null }, { status: 500 });
  }
}
