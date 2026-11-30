import "server-only";

import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

// The service-account key is a secret: it gives full access to the project.
// It is stored base64-encoded in one env var (no NEXT_PUBLIC_ prefix, so it never reaches the browser).
function loadServiceAccount() {
  const encoded = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;
  if (!encoded) {
    throw new Error(
      "Missing FIREBASE_SERVICE_ACCOUNT_BASE64. Check .env.local (or the Vercel environment variables).",
    );
  }
  return JSON.parse(Buffer.from(encoded, "base64").toString("utf8"));
}

// Created on first use, not at import time, so builds and tests don't need the secret.
function adminApp() {
  return getApps().length
    ? getApp()
    : initializeApp({ credential: cert(loadServiceAccount()) });
}

export const adminAuth = () => getAuth(adminApp());
export const adminDb = () => getFirestore(adminApp());
