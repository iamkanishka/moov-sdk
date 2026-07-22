/**
 * Moov webhook signature verification and event parsing.
 *
 *   import { parseEvent, InvalidSignatureError } from "moov-client/webhooks";
 *
 *   const event = await parseEvent(request.headers, rawBody, secret);
 *   switch (event.type) {
 *     case "transfer.updated":
 *       // event.data is unknown — cast/validate to your own payload type
 *       break;
 *   }
 */

import type { WebhookEventData } from "./types.js";

export class MissingSignatureHeadersError extends Error {
  constructor() {
    super("moov/webhooks: missing signature headers");
    this.name = "MissingSignatureHeadersError";
    Object.setPrototypeOf(this, MissingSignatureHeadersError.prototype);
  }
}

export class InvalidSignatureError extends Error {
  constructor() {
    super("moov/webhooks: invalid signature");
    this.name = "InvalidSignatureError";
    Object.setPrototypeOf(this, InvalidSignatureError.prototype);
  }
}

/** A subset of the Headers interface accepted by verification functions. */
export interface HeaderLike {
  get(name: string): string | null;
}

/** Accepts a native Headers, a plain object, or a Map of header values. */
export type HeaderSource = HeaderLike | Record<string, string | undefined> | Map<string, string>;

function toHeaderLike(source: HeaderSource): HeaderLike {
  if (typeof (source as HeaderLike).get === "function") {
    return source as HeaderLike;
  }
  if (source instanceof Map) {
    const map = source;
    return { get: (name: string) => map.get(name) ?? map.get(name.toLowerCase()) ?? null };
  }
  const obj = source as Record<string, string | undefined>;
  const lower = new Map<string, string>();
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) lower.set(k.toLowerCase(), v);
  }
  return { get: (name: string) => lower.get(name.toLowerCase()) ?? null };
}

/**
 * Verifies the HMAC-SHA512 signature on a raw webhook request body, then
 * parses it into a typed {@link WebhookEventData}.
 *
 * `raw` must be the exact, unmodified bytes Moov sent (a string or the raw
 * bytes) — not a re-serialized copy, or the signature will not match.
 * `secret` is the per-webhook signing secret from the Moov dashboard.
 */
export async function parseEvent<T = unknown>(
  headers: HeaderSource,
  raw: string | Uint8Array,
  secret: string,
): Promise<WebhookEventData<T>> {
  await verifySignature(headers, secret);
  const text = typeof raw === "string" ? raw : new TextDecoder().decode(raw);
  return JSON.parse(text) as WebhookEventData<T>;
}

/**
 * Checks the HMAC-SHA512 signature without parsing the body. Throws
 * {@link MissingSignatureHeadersError} or {@link InvalidSignatureError} on
 * failure; resolves silently when the signature is valid.
 */
export async function verifySignature(headers: HeaderSource, secret: string): Promise<void> {
  const h = toHeaderLike(headers);
  const timestamp = h.get("x-timestamp");
  const nonce = h.get("x-nonce");
  const webhookID = h.get("x-webhook-id");
  const signature = h.get("x-signature");

  if (!timestamp || !nonce || !webhookID || !signature) {
    throw new MissingSignatureHeadersError();
  }

  const expected = await computeSignature(timestamp, nonce, webhookID, secret);

  // Constant-time comparison. Length guard first: mismatched lengths are
  // not a timing side-channel here (the expected length — 128 hex chars —
  // is public knowledge, not a secret).
  if (expected.length !== signature.length || !timingSafeEqualHex(expected, signature)) {
    throw new InvalidSignatureError();
  }
}

/**
 * Returns the hex-encoded HMAC-SHA512 that Moov puts in X-Signature for the
 * given header values and signing secret. Useful for testing your own
 * webhook handler.
 */
export async function computeSignature(
  timestamp: string,
  nonce: string,
  webhookID: string,
  secret: string,
): Promise<string> {
  const payload = `${timestamp}|${nonce}|${webhookID}`;
  const subtle = getSubtleCrypto();
  const key = await subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["sign"],
  );
  const signature = await subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return bytesToHex(new Uint8Array(signature));
}

function getSubtleCrypto(): SubtleCrypto {
  const c = (globalThis as { crypto?: Crypto }).crypto;
  if (!c?.subtle) {
    throw new Error(
      "moov/webhooks: Web Crypto API (crypto.subtle) is not available in this runtime",
    );
  }
  return c.subtle;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/** The set of event type strings Moov documents. Informational only —
 * {@link parseEvent} handles unknown types transparently. */
export const KNOWN_EVENT_TYPES = [
  "account.created",
  "account.updated",
  "account.deleted",
  "representative.created",
  "representative.updated",
  "representative.deleted",
  "representative.disabled",
  "capability.requested",
  "capability.updated",
  "bankAccount.created",
  "bankAccount.updated",
  "bankAccount.deleted",
  "transfer.created",
  "transfer.updated",
  "walletTransaction.updated",
  "dispute.created",
  "dispute.updated",
  "paymentMethod.enabled",
  "paymentMethod.disabled",
  "balance.updated",
  "cancellation.created",
  "cancellation.updated",
  "refund.created",
  "refund.updated",
  "networkID.updated",
  "card.autoUpdated",
  "billingStatement.created",
  "invoice.created",
  "invoice.updated",
  "sweep.created",
  "sweep.updated",
] as const;

export type KnownEventType = (typeof KNOWN_EVENT_TYPES)[number];
