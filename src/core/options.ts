import type { RetryConfig } from "./retry.js";

export const DEFAULT_BASE_URL = "https://api.moov.io";
export const DEFAULT_API_VERSION = "v2026.04.00";
export const DEFAULT_TIMEOUT_MS = 30_000;

/** A logger sink. Compatible with `console` and most structured loggers. */
export interface Logger {
  debug: (message: string, meta?: Record<string, unknown>) => void;
  warn: (message: string, meta?: Record<string, unknown>) => void;
  error: (message: string, meta?: Record<string, unknown>) => void;
}

export const noopLogger: Logger = {
  debug: () => {},
  warn: () => {},
  error: () => {},
};

export type AuthProvider = { header(): string };

export class BasicAuth implements AuthProvider {
  constructor(
    private readonly publicKey: string,
    private readonly privateKey: string,
  ) {}
  header(): string {
    const encoded =
      typeof btoa === "function"
        ? btoa(`${this.publicKey}:${this.privateKey}`)
        : Buffer.from(`${this.publicKey}:${this.privateKey}`, "utf-8").toString("base64");
    return `Basic ${encoded}`;
  }
}

export class BearerAuth implements AuthProvider {
  constructor(private readonly token: string) {}
  header(): string {
    return `Bearer ${this.token}`;
  }
}

/** Options accepted by the {@link MoovClient} constructor. */
export interface ClientOptions {
  /** Overrides the API base URL (e.g. for a sandbox or test server). */
  baseURL?: string;
  /**
   * Sets the X-Moov-Version header sent on every request. Always set this
   * explicitly — Moov silently falls back to legacy behavior when omitted.
   */
  apiVersion?: string;
  /** Replaces the underlying fetch implementation (defaults to `globalThis.fetch`). */
  fetch?: typeof fetch;
  /** How many *additional* attempts to make on transient failures (default 3). */
  maxRetries?: number;
  /** Base delay for exponential backoff, in ms (default 250). */
  retryBaseDelayMs?: number;
  /** Maximum delay for exponential backoff, in ms (default 8000). */
  retryMaxDelayMs?: number;
  /** Per-request timeout, in ms (default 30000). Set 0 to disable. */
  timeoutMs?: number;
  /** Structured logger for request/retry telemetry. */
  logger?: Logger;
  /** Called before each retry sleep. */
  onRetry?: (attempt: number, delayMs: number, err: unknown) => void;
}

export interface ResolvedClientConfig {
  baseURL: string;
  apiVersion: string;
  auth: AuthProvider;
  fetchImpl: typeof fetch;
  retry: RetryConfig;
  timeoutMs: number;
  logger: Logger;
}

/** Per-call options, e.g. `moov.transfers.create(accountID, req, { idempotencyKey: "order-42" })`. */
export interface RequestOptions {
  /**
   * Pins an explicit idempotency key for this call. Derive it from your own
   * order or job ID so retries across process restarts are deduplicated too.
   * Endpoints that are idempotent by nature (Transfers.create, etc.)
   * auto-generate a UUID v4 key when this is omitted.
   */
  idempotencyKey?: string;
  /** Sets X-Wait-For (e.g. "rail-response" for synchronous transfer creation). */
  waitFor?: string;
  /** Overrides the API version for this single call. */
  apiVersion?: string;
  /** Overrides the retry count for this single call. */
  maxRetries?: number;
  /** Aborts the request (and any pending retries) when triggered. */
  signal?: AbortSignal;
  /** Additional headers to send with this request. */
  headers?: Record<string, string>;
}
