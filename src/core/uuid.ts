/**
 * Generates a UUID v4 string, used for auto-generated idempotency keys.
 * Prefers the Web Crypto API (available in Node 18+, browsers, and edge
 * runtimes); falls back to Math.random for exotic environments.
 */
export function newUUID(): string {
  const g = globalThis as { crypto?: Crypto };
  if (g.crypto?.randomUUID) {
    return g.crypto.randomUUID();
  }
  // Fallback: RFC 4122 v4 via Math.random (not cryptographically strong,
  // but only ever used as a request-deduplication key, never a secret).
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
