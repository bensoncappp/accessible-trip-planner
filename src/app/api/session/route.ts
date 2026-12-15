import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { readBearerToken } from "@/lib/auth/bearer";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
} from "@/lib/auth/session-cookie";
import { adminAuth } from "@/lib/firebase/admin";

// POST /api/session: swap a Firebase ID token (from the browser) for an httpOnly session cookie.
export async function POST(request: Request) {
  const idToken = readBearerToken(request.headers.get("authorization"));
  if (!idToken) {
    return NextResponse.json({ error: "Missing ID token" }, { status: 401 });
  }

  try {
    // Checks the token's signature, expiry and project before trusting it.
    await adminAuth().verifyIdToken(idToken);
    const sessionCookie = await adminAuth().createSessionCookie(idToken, {
      expiresIn: SESSION_MAX_AGE_SECONDS * 1000,
    });

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, sessionCookie, {
      httpOnly: true, // page scripts can't read it
      secure: process.env.NODE_ENV === "production", // HTTPS only on Vercel
      sameSite: "lax", // not sent on cross-site POSTs
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid ID token" }, { status: 401 });
  }
}

// DELETE /api/session: sign out on the server by removing the cookie.
export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  return NextResponse.json({ ok: true });
}
