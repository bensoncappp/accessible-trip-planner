"use client";

import { FirebaseError } from "firebase/app";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import Link from "next/link";
import { useState } from "react";

import { useAuth } from "@/components/auth/auth-provider";
import { auth } from "@/lib/firebase/client";

export function AuthButton() {
  const { user, loading } = useAuth();
  const [error, setError] = useState<string | null>(null);

  async function handleSignIn() {
    setError(null);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err) {
      // Closing the popup is the user's choice, not an error.
      if (
        err instanceof FirebaseError &&
        err.code === "auth/popup-closed-by-user"
      ) {
        return;
      }
      setError("Sign-in didn't work. Please try again.");
    }
  }

  if (loading) {
    return (
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        Checking sign-in…
      </p>
    );
  }

  return (
    <div className="flex flex-col items-start gap-2">
      {user ? (
        <>
          <p className="text-sm">
            Signed in as <strong>{user.displayName ?? user.email}</strong>
          </p>
          <Link
            href="/account"
            className="text-sm underline underline-offset-4"
          >
            Your account
          </Link>
          <button
            type="button"
            onClick={() => signOut(auth)}
            className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            Sign out
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={handleSignIn}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Sign in with Google
        </button>
      )}
      {error && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
