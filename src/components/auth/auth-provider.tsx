"use client";

import { onAuthStateChanged, type User } from "firebase/auth";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

import { auth } from "@/lib/firebase/client";

type AuthState = {
  user: User | null;
  loading: boolean;
};

const AuthContext = createContext<AuthState>({ user: null, loading: true });

// Keeps the server's session cookie in step with the browser's sign-in state.
async function syncServerSession(user: User | null) {
  try {
    if (user) {
      const idToken = await user.getIdToken();
      await fetch("/api/session", {
        method: "POST",
        headers: { Authorization: `Bearer ${idToken}` },
      });
    } else {
      await fetch("/api/session", { method: "DELETE" });
    }
  } catch (error) {
    console.error("Couldn't sync the server session", error);
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, loading: true });
  const router = useRouter();

  useEffect(() => {
    // Firebase calls this once on load (restoring any saved sign-in) and again on every sign-in or sign-out.
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      await syncServerSession(user);
      setState({ user, loading: false });
      // Re-render server components so they see the new cookie.
      router.refresh();
    });
    return unsubscribe;
  }, [router]);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
