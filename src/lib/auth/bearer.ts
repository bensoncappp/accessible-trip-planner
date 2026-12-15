/**
 * Reads the token from an "Authorization: Bearer <token>" header.
 * Returns null when the header is missing or isn't a Bearer token.
 */
export function readBearerToken(header: string | null): string | null {
  if (!header) return null;
  const [scheme, token, ...rest] = header.trim().split(/\s+/);
  if (scheme?.toLowerCase() !== "bearer" || !token || rest.length > 0) {
    return null;
  }
  return token;
}
