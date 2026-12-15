import Link from "next/link";

import { getSessionUser } from "@/lib/auth/session";

export default async function AccountPage() {
  const user = await getSessionUser();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-4 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Your account</h1>
      {user ? (
        <p className="text-lg">
          The server verified you as{" "}
          <strong>{user.name ?? user.email ?? user.uid}</strong>.
        </p>
      ) : (
        <p className="text-lg">
          The server doesn&apos;t see a session. Sign in on the home page first.
        </p>
      )}
      <Link href="/" className="text-sm underline underline-offset-4">
        Back to home
      </Link>
    </main>
  );
}
