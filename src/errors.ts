/**
 * Public error hierarchy for the Moov SDK.
 *
 *   import { MoovAPIError, isNotFound } from "moov-client";
 *
 *   try {
 *     await moov.accounts.get(accountID);
 *   } catch (err) {
 *     if (isNotFound(err)) return null;
 *     if (err instanceof MoovAPIError) {
 *       console.error(err.statusCode, err.requestID, err.message);
 *     }
 *     throw err;
 *   }
 */

/** A stable, pattern-matchable classification of an API error. */
export type ErrorType =
  | "bad_request"
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "conflict"
  | "unprocessable_entity"
  | "too_many_requests"
  | "server_error"
  | "gateway_timeout"
  | "unknown";

/**
 * MoovAPIError wraps a non-2xx HTTP response from the Moov API.
 */
export class MoovAPIError extends Error {
  readonly statusCode: number;
  readonly errorType: ErrorType;
  readonly body: Record<string, unknown> | undefined;
  readonly requestID: string | undefined;
  readonly retryAfterMs: number;

  constructor(params: {
    statusCode: number;
    errorType: ErrorType;
    message: string;
    body?: Record<string, unknown>;
    requestID?: string;
    retryAfterMs?: number;
  }) {
    const requestIDSuffix = params.requestID ? ` [x-request-id: ${params.requestID}]` : "";
    super(
      `moov: ${params.errorType} (status=${params.statusCode}): ${params.message}${requestIDSuffix}`,
    );
    this.name = "MoovAPIError";
    this.statusCode = params.statusCode;
    this.errorType = params.errorType;
    this.body = params.body;
    this.requestID = params.requestID;
    this.retryAfterMs = params.retryAfterMs ?? 0;
    Object.setPrototypeOf(this, MoovAPIError.prototype);
  }

  /** Whether this error is generally safe to retry (429, 5xx, 504). */
  get isTransient(): boolean {
    return (
      this.errorType === "too_many_requests" ||
      this.errorType === "server_error" ||
      this.errorType === "gateway_timeout"
    );
  }
}

/**
 * MoovNetworkError wraps a transport-level failure (DNS, TCP, TLS, timeout,
 * abort) that occurred before an HTTP response was received.
 */
export class MoovNetworkError extends Error {
  override readonly cause: unknown;

  constructor(cause: unknown) {
    const causeMessage = cause instanceof Error ? cause.message : String(cause);
    super(`moov: network error: ${causeMessage}`);
    this.name = "MoovNetworkError";
    this.cause = cause;
    Object.setPrototypeOf(this, MoovNetworkError.prototype);
  }

  /** Network errors are always considered transient/retryable. */
  get isTransient(): boolean {
    return true;
  }
}

/**
 * MoovDecodeError is returned when a successful HTTP response body could
 * not be parsed as JSON.
 */
export class MoovDecodeError extends Error {
  override readonly cause: unknown;

  constructor(cause: unknown) {
    const causeMessage = cause instanceof Error ? cause.message : String(cause);
    super(`moov: failed to decode response: ${causeMessage}`);
    this.name = "MoovDecodeError";
    this.cause = cause;
    Object.setPrototypeOf(this, MoovDecodeError.prototype);
  }

  get isTransient(): boolean {
    return false;
  }
}

export type MoovError = MoovAPIError | MoovNetworkError | MoovDecodeError;

/** Reports whether err is worth retrying. */
export function isTransientError(err: unknown): boolean {
  if (err instanceof MoovAPIError) return err.isTransient;
  if (err instanceof MoovNetworkError) return err.isTransient;
  if (err instanceof MoovDecodeError) return err.isTransient;
  return false;
}

/** Returns the Retry-After hint (ms) carried by err, or 0. */
export function retryAfterMs(err: unknown): number {
  if (err instanceof MoovAPIError) return err.retryAfterMs;
  return 0;
}

// ---------------------------------------------------------------------------
// Convenience type guards
// ---------------------------------------------------------------------------

export function isNotFound(err: unknown): err is MoovAPIError {
  return err instanceof MoovAPIError && err.statusCode === 404;
}

export function isUnauthorized(err: unknown): err is MoovAPIError {
  return err instanceof MoovAPIError && err.statusCode === 401;
}

export function isForbidden(err: unknown): err is MoovAPIError {
  return err instanceof MoovAPIError && err.statusCode === 403;
}

export function isConflict(err: unknown): err is MoovAPIError {
  return err instanceof MoovAPIError && err.statusCode === 409;
}

export function isValidationError(err: unknown): err is MoovAPIError {
  return err instanceof MoovAPIError && (err.statusCode === 400 || err.statusCode === 422);
}

export function isRateLimited(err: unknown): err is MoovAPIError {
  return err instanceof MoovAPIError && err.statusCode === 429;
}

// ---------------------------------------------------------------------------
// Internal constructors
// ---------------------------------------------------------------------------

function statusToErrorType(code: number): ErrorType {
  switch (code) {
    case 400:
      return "bad_request";
    case 401:
      return "unauthorized";
    case 403:
      return "forbidden";
    case 404:
      return "not_found";
    case 409:
      return "conflict";
    case 422:
      return "unprocessable_entity";
    case 429:
      return "too_many_requests";
    case 500:
    case 502:
    case 503:
      return "server_error";
    case 504:
      return "gateway_timeout";
    default:
      return "unknown";
  }
}

function extractMessage(body: Record<string, unknown> | undefined, code: number): string {
  if (body) {
    const err = body["error"];
    if (typeof err === "string" && err !== "") return err;
    for (const value of Object.values(body)) {
      if (typeof value === "string" && value !== "") return value;
    }
  }
  switch (code) {
    case 404:
      return "the requested resource was not found";
    case 401:
      return "missing or expired authentication";
    case 403:
      return "not authorized to perform this request";
    case 429:
      return "rate limited — slow down and retry";
    case 500:
    case 502:
    case 503:
      return "Moov experienced an internal error";
    case 504:
      return "a downstream service failed to respond in time";
    default:
      return "request failed";
  }
}

/** Extracts a millisecond retry hint from an "NNN ms" / "NNN milliseconds" fragment. */
function extractDigitsBeforeMs(s: string): number | undefined {
  const match = /(\d+)\s*(?:ms|milliseconds)\b/.exec(s);
  if (!match || !match[1]) return undefined;
  return Number(match[1]);
}

function extractRetryAfter(headers: Headers, body: Record<string, unknown> | undefined): number {
  const ra = headers.get("retry-after");
  if (ra) {
    const secs = Number(ra.trim());
    if (Number.isFinite(secs)) return secs * 1000;
  }
  if (body) {
    const err = body["error"];
    if (typeof err === "string") {
      const ms = extractDigitsBeforeMs(err);
      if (ms !== undefined) return ms;
    }
  }
  return 0;
}

/** Builds a MoovAPIError from a non-2xx fetch Response. Consumes the body. */
export async function apiErrorFromResponse(response: Response): Promise<MoovAPIError> {
  let body: Record<string, unknown> | undefined;
  try {
    const text = await response.text();
    if (text) {
      const parsed: unknown = JSON.parse(text);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        body = parsed as Record<string, unknown>;
      }
    }
  } catch {
    // Body wasn't valid JSON (or couldn't be read); proceed with no body so
    // the caller still gets a usable error with status/message info.
    body = undefined;
  }

  return new MoovAPIError({
    statusCode: response.status,
    errorType: statusToErrorType(response.status),
    message: extractMessage(body, response.status),
    body,
    requestID: response.headers.get("x-request-id") ?? undefined,
    retryAfterMs: extractRetryAfter(response.headers, body),
  });
}
