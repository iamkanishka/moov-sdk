/**
 * Converts a plain object into a "?k=v&..." query string. Only defined,
 * non-empty, non-zero values are included (mirroring the Go SDK's
 * `omitempty` query encoding). `undefined`, `null`, `""`, `0`, and `false`
 * are all omitted, matching Go's zero-value semantics for query params.
 */
export function encodeQuery(
  params: Record<string, string | number | boolean | undefined> | undefined,
): string {
  if (!params) return "";
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    if (value === "" || value === 0 || value === false) continue;
    search.set(key, String(value));
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}
